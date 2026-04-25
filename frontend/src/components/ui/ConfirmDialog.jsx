import Modal from "./Modal";
import Button from "./Button";

export default function ConfirmDialog({
    open,
    onClose,
    onConfirm,
    title = "Tasdiqlaysizmi?",
    description,
    confirmLabel = "Ha",
    cancelLabel = "Bekor qilish",
    danger = false,
    loading = false,
}) {
    return (
        <Modal
            open={open}
            onClose={onClose}
            title={title}
            description={description}
            size="sm"
            footer={
                <>
                    <Button variant="secondary" onClick={onClose} disabled={loading}>
                        {cancelLabel}
                    </Button>
                    <Button
                        variant={danger ? "danger" : "primary"}
                        onClick={onConfirm}
                        loading={loading}
                    >
                        {confirmLabel}
                    </Button>
                </>
            }
        >
            <div className="text-sm text-gray-600">{description}</div>
        </Modal>
    );
}
