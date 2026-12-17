import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Plus, Trash2 } from 'lucide-react';
import { ConfirmDialog } from '../common/ConfirmDialog';
import { CreateMatrixModal } from '../matrix/CreateMatrixModal';
import { useMatrixStore } from '../../store/useMatrixStore';
import { PrioritySymbol, Logo } from '../common/Logo';
import { createSampleTasks } from '../../utils/sample';
import { QUADRANT_CONFIG, quadrants } from '../../utils/constants';
import './home.css';

type HomeProps = {
  welcome: boolean;
  open: (matrixId: string) => void;
  onWelcomeChange: (welcome: boolean) => void;
};

const decisionRows = [
  { importance: 'Important', areas: ['doFirst', 'schedule'] },
  { importance: 'Not important', areas: ['delegate', 'eliminate'] },
] as const;

function Priorities() {
  return (
    <div className="priorities">
      <table aria-label="Eisenhower decision matrix">
        <thead>
          <tr>
            <td />
            <th scope="col">Urgent</th>
            <th scope="col">Not urgent</th>
          </tr>
        </thead>
        <tbody>
          {decisionRows.map(({ importance, areas }) => (
            <tr key={importance}>
              <th scope="row"><span>{importance}</span></th>
              {areas.map((area) => (
                <td key={area}>
                  <PrioritySymbol area={area} />
                  {QUADRANT_CONFIG[area].title}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Library({ open }: Pick<HomeProps, 'open'>) {
  const { getMatrixSummaries, deleteMatrix } = useMatrixStore();
  const matrices = getMatrixSummaries();
  const [pending, setPending] = useState<string>();
  const target = matrices.find((matrix) => matrix.id === pending);
  return (
    <>
      <div className="library-table">
        <div className="library-columns" aria-hidden="true">
          <span>Matrix</span>
          {quadrants.map((area) => (
            <span key={area} data-area={area}>
              <PrioritySymbol area={area} />
              {QUADRANT_CONFIG[area].title}
            </span>
          ))}
        </div>
        {matrices.map(({ id, name, lastModified, taskCounts, totalTasks }) => (
          <div className="library-item" key={id}>
            <button type="button" className="library-open" onClick={() => open(id)}>
              <span className="library-name">
                <strong>{name}</strong>
                <small>
                  {totalTasks} {totalTasks === 1 ? 'task' : 'tasks'} · Updated{' '}
                  {new Date(lastModified).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </small>
              </span>
              {quadrants.map((area) => (
                <span key={area} className="area-count" data-area={area}>
                  <PrioritySymbol area={area} />
                  <span className="sr-only">{QUADRANT_CONFIG[area].title} </span>
                  {taskCounts[area]}
                </span>
              ))}
              <ArrowRight size={19} />
            </button>
            <button className="library-delete" aria-label={'Delete ' + name} onClick={() => setPending(id)}>
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>
      {target && (
        <ConfirmDialog
          isOpen
          danger
          title="Delete matrix?"
          message={'“' + target.name + '” and all its tasks will be removed.'}
          confirmText="Delete matrix"
          onCancel={() => setPending(undefined)}
          onConfirm={() => {
            deleteMatrix(target.id);
            setPending(undefined);
          }}
        />
      )}
    </>
  );
}

export function AllMatricesPage({ welcome, open, onWelcomeChange }: HomeProps) {
  const [creating, setCreating] = useState(false);
  const { matrices, createMatrix } = useMatrixStore();
  const landing = welcome || matrices.length === 0;
  const create = (
    <button className="create" onClick={() => setCreating(true)}>
      <Plus size={19} />
      {landing ? 'Create a matrix' : 'New matrix'}
    </button>
  );
  return (
    <div className="home">
      <div className="home-top">
        <button className="home-brand" onClick={() => onWelcomeChange(true)} aria-label="Dcyde home">
          <Logo />
        </button>
        {landing && matrices.length > 0 && (
          <button className="home-link" onClick={() => onWelcomeChange(false)}>
            All matrices <ArrowRight size={17} />
          </button>
        )}
        {!landing && (
          <button className="home-link" onClick={() => onWelcomeChange(true)}>
            How it works <ArrowUpRight size={16} />
          </button>
        )}
      </div>
      {landing ? (
        <main className="welcome">
          <div className="intro">
            <h1>
              What comes
              <br />
              <em>first?</em>
            </h1>
            <p>Sort your tasks by urgency and importance with the Eisenhower Matrix.</p>
            <div className="home-actions">
              {create}
              {!matrices.length && (
                <button className="home-link" onClick={() => open(createMatrix('Launch week', createSampleTasks()))}>
                  Try a sample <ArrowRight size={17} />
                </button>
              )}
            </div>
          </div>
          <Priorities />
        </main>
      ) : (
        <main className="library">
          <div className="library-title">
            <h1>All matrices</h1>
            {create}
          </div>
          <Library open={open} />
        </main>
      )}
      <footer>
        <a href="https://clarru.com/" target="_blank" rel="noreferrer">
          Made by Clarru <ArrowUpRight size={14} />
        </a>
        <a href="https://github.com/Clarru/dcyde" target="_blank" rel="noreferrer">
          GitHub <ArrowUpRight size={14} />
        </a>
      </footer>
      <CreateMatrixModal
        isOpen={creating}
        onClose={() => setCreating(false)}
        onCreateMatrix={(name) => open(createMatrix(name))}
      />
    </div>
  );
}
