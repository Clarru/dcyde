import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { AllMatricesPage } from './components/pages/AllMatricesPage';
import { MatrixPage } from './components/pages/MatrixPage';
import { useMatrixStore } from './store/useMatrixStore';
import { useTaskStore } from './store/useTaskStore';
import { findMatrixBySlug, matrixPath } from './utils/urlUtils';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/:matrixSlug" element={<MatrixPageWrapper />} />
      </Routes>
    </BrowserRouter>
  );
}

function useOpenMatrix() {
  const navigate = useNavigate();
  return (id: string, replace = false) => {
    // Creation and renaming can happen in the same event as navigation.
    navigate(matrixPath(useMatrixStore.getState().matrices, id), { replace });
  };
}

function HomePage() {
  const open = useOpenMatrix();
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    const store = useMatrixStore.getState();
    if (store.matrices.length) return;
    const { unassigned, doFirst, schedule, delegate, eliminate } = useTaskStore.getState();
    const id = store.migrateFromTaskStore({ unassigned, doFirst, schedule, delegate, eliminate });
    if (id) navigate(matrixPath(useMatrixStore.getState().matrices, id), { replace: true });
  }, [navigate]);

  return (
    <AllMatricesPage
      welcome={params.has('welcome')}
      onWelcomeChange={show => setParams(show ? { welcome: '1' } : {})}
      open={open}
    />
  );
}

function MatrixPageWrapper() {
  const { matrixSlug } = useParams();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const open = useOpenMatrix();
  // Resolve on navigation. A rename updates the store before replacing the old URL.
  const matrix = findMatrixBySlug(useMatrixStore.getState().matrices, matrixSlug || '', params.get('id'));

  // The board keeps its desktop layout on phones, with pinch zoom available.
  useEffect(() => {
    const meta = document.querySelector<HTMLMetaElement>('meta[name="viewport"]');
    if (!meta) return;
    const previous = meta.content;
    meta.content = 'width=1200';
    return () => { meta.content = previous; };
  }, []);

  if (!matrix) return <Navigate to="/" replace />;

  return (
    <MatrixPage
      key={matrix.id}
      matrixId={matrix.id}
      onNavigateToAll={() => navigate('/')}
      onNavigateToMatrix={open}
    />
  );
}
