import React, { useState } from 'react';
import { Button, Input, Card, Typography } from 'antd';

const { Title, Text } = Typography;

const TroChoiDuDoan: React.FC = () => {
  const [soNgauNhien, setSoNgauNhien] = useState<number>(
    Math.floor(Math.random() * 100) + 1
  );
  const [soLuot, setSoLuot] = useState<number>(10);
  const [duDoan, setDuDoan] = useState<string>('');
  const [thongBao, setThongBao] = useState<string>(
    'Tôi đã chọn một số từ 1 đến 100.'
  );
  const [ketThuc, setKetThuc] = useState<boolean>(false);

  const checkGuess = () => {
    const so = parseInt(duDoan);

    if (isNaN(so)) {
      setThongBao('Vui lòng nhập số hợp lệ!');
      return;
    }

    if (soLuot <= 0) return;

    if (so < soNgauNhien) {
      setThongBao('Bạn đoán quá thấp!');
      setSoLuot(soLuot - 1);
    } else if (so > soNgauNhien) {
      setThongBao('Bạn đoán quá cao!');
      setSoLuot(soLuot - 1);
    } else {
      setThongBao('🎉 Chúc mừng! Bạn đã đoán đúng!');
      setKetThuc(true);
      return;
    }

    if (soLuot - 1 === 0) {
      setThongBao(`❌ Bạn đã hết lượt! Số đúng là ${soNgauNhien}`);
      setKetThuc(true);
    }

    setDuDoan('');
  };

  const choiLai = () => {
    setSoNgauNhien(Math.floor(Math.random() * 100) + 1);
    setSoLuot(10);
    setThongBao('Tôi đã chọn một số từ 1 đến 100.');
    setKetThuc(false);
    setDuDoan('');
  };

  return (
    <Card style={{ maxWidth: 500, margin: '50px auto', textAlign: 'center' }}>
      <Title level={2}>🎮 Trò Chơi Đoán Số</Title>

      <Text>Số lượt còn lại: {soLuot}</Text>

      <div style={{ marginTop: 20 }}>
        <Input
          type="number"
          value={duDoan}
          onChange={(e) => setDuDoan(e.target.value)}
          disabled={ketThuc}
          placeholder="Nhập số từ 1 đến 100"
        />
      </div>

      <Button
        type="primary"
        onClick={checkGuess}
        style={{ marginTop: 15 }}
        disabled={ketThuc}
      >
        Đoán
      </Button>

      <div style={{ marginTop: 20 }}>
        <Text strong>{thongBao}</Text>
      </div>

      {ketThuc && (
        <Button style={{ marginTop: 20 }} onClick={choiLai}>
          Chơi lại
        </Button>
      )}
    </Card>
  );
};

export default TroChoiDuDoan;