import { useAlertContext } from '../context/AlertContext.jsx';

export default function AlertDialog() {
  const { isOpen, type, message, onClose } = useAlertContext();
  if (!isOpen) return null;

  const isSuccess = type === 'success';

  return (
    <div className="alert-backdrop" role="dialog" aria-modal="true" aria-labelledby="alert-title">
      <div className={`alert-modal ${isSuccess ? 'alert-success' : 'alert-error'}`}>
        <h3 id="alert-title">{isSuccess ? 'All good!' : 'Oops!'}</h3>
        <p>{message}</p>
        <button type="button" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}
