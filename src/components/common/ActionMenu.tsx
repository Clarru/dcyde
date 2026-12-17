import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { ChevronRight } from 'lucide-react';
import { Portal } from './Portal';

type Action = {
  label: string;
  icon: ReactNode;
  disabled?: boolean;
  danger?: boolean;
  onClick: () => void;
};

type Entry = Action | (Omit<Action, 'onClick'> & { submenu: Action[] }) | null;

interface ActionMenuProps {
  x: number;
  y: number;
  options: Entry[];
  onClose: () => void;
}

export function ActionMenu({ x, y, options, onClose }: ActionMenuProps) {
  const panel = useRef<HTMLDivElement>(null);
  const flyout = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const selected = active === null ? null : options[active];
  const submenu = selected && 'submenu' in selected ? selected.submenu : null;

  useLayoutEffect(() => {
    const root = panel.current!;
    const place = (el: HTMLElement, left: number, top: number) => {
      el.style.left = Math.max(8, Math.min(left, innerWidth - el.offsetWidth - 8)) + 'px';
      el.style.top = Math.max(8, Math.min(top, innerHeight - el.offsetHeight - 8)) + 'px';
    };
    place(root, x, y);
    if (active !== null && flyout.current) {
      const target = root.children[active].getBoundingClientRect();
      const bounds = root.getBoundingClientRect();
      const width = flyout.current.offsetWidth;
      place(
        flyout.current,
        bounds.right + width + 8 <= innerWidth ? bounds.right : bounds.left - width,
        target.top - 6,
      );
    }
  }, [active, x, y]);

  useLayoutEffect(() => {
    const trigger = document.activeElement;
    const main = panel.current;
    panel.current?.querySelector<HTMLButtonElement>('button:enabled')?.focus({ preventScroll: true });
    return () => {
      if (
        trigger instanceof HTMLElement &&
        (main?.contains(document.activeElement) || document.activeElement?.closest('.action-menu'))
      ) {
        trigger.focus({ preventScroll: true });
      }
    };
  }, []);

  useEffect(() => {
    function outside(e: Event) {
      if (!panel.current?.contains(e.target as Node) && !flyout.current?.contains(e.target as Node))
        onClose();
    }
    function key(e: KeyboardEvent) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        const current = document.activeElement;
        const parent = current?.closest('.action-menu');
        if (!parent) return;
        const buttons = Array.from(parent.querySelectorAll<HTMLButtonElement>('button:enabled'));
        const i = buttons.findIndex((button) => button === current);
        e.preventDefault();
        buttons[(i + (e.key === 'ArrowDown' ? 1 : -1) + buttons.length) % buttons.length]?.focus();
      }
      if (e.key === 'Escape') {
        if (active === null) onClose();
        else {
          (panel.current?.children[active] as HTMLElement)?.focus();
          setActive(null);
        }
      }
    }
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', key);
    document.addEventListener('focusin', outside);
    window.addEventListener('resize', onClose);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', key);
      document.removeEventListener('focusin', outside);
      window.removeEventListener('resize', onClose);
    };
  }, [active, onClose]);

  function items(entries: Entry[], nested = false) {
    return entries.map((option, i) => {
      if (!option) return <hr key={i} />;
      const more = 'submenu' in option;
      return (
        <button
          key={i}
          type="button"
          className={option.danger ? 'text-red-600' : undefined}
          disabled={option.disabled}
          aria-expanded={more ? active === i : undefined}
          onMouseEnter={() => {
            if (!nested) setActive(more && !option.disabled ? i : null);
          }}
          onClick={() => {
            if (more) {
              setActive(i);
              requestAnimationFrame(() =>
                flyout.current?.querySelector<HTMLButtonElement>('button:enabled')?.focus(),
              );
            } else {
              onClose();
              option.onClick();
            }
          }}
        >
          {option.icon}
          <span>{option.label}</span>
          {more && <ChevronRight />}
        </button>
      );
    });
  }

  return (
    <Portal>
      <div className="popover action-menu" ref={panel}>
        {items(options)}
      </div>
      {submenu && (
        <div className="popover action-menu" ref={flyout}>
          {items(submenu, true)}
        </div>
      )}
    </Portal>
  );
}
