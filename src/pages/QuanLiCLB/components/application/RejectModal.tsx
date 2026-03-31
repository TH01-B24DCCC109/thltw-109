import { Modal, Input } from 'antd';

interface Props {
  open: boolean;
  onOk: (reason: string) => void;
  onCancel: () => void;
}

export const RejectModal: React.FC<Props> = ({ open, onOk, onCancel }) => {
  const [reason, setReason] = React.useState('');

  return (
    <Modal
      open={open}
      onOk={() => onOk(reason)}
      onCancel={onCancel}
      title="Lý do từ chối"
    >
      <Input onChange={(e) => setReason(e.target.value)} />
    </Modal>
  );
};