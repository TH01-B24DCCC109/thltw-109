import { Button, Card, List } from 'antd';
import { useState } from 'react';

type Choice = 'Búa' | 'Bao' | 'Kéo';

interface History {
  player: Choice;
  computer: Choice;
  result: string;
}

export default function Bai1() {
  const [history, setHistory] = useState<History[]>([]);
  const [result, setResult] = useState('');

  const choices: Choice[] = ['Búa', 'Bao', 'Kéo'];

  const getComputerChoice = () => {
    return choices[Math.floor(Math.random() * 3)];
  };

  const getResult = (player: Choice, computer: Choice) => {
    if (player === computer) return 'Hòa';

    if (
      (player === 'Búa' && computer === 'Kéo') ||
      (player === 'Kéo' && computer === 'Bao') ||
      (player === 'Bao' && computer === 'Búa')
    ) {
      return 'Thắng';
    }

    return 'Thua';
  };

  const play = (player: Choice) => {
    const computer = getComputerChoice();
    const kq = getResult(player, computer);

    setResult(kq);

    setHistory([
      { player, computer, result: kq },
      ...history,
    ]);
  };

  return (
    <Card title="Trò chơi Oẳn Tù Tì">

      <Button onClick={() => play('Búa')}>Búa</Button>
      <Button onClick={() => play('Bao')} style={{ margin: 10 }}>Bao</Button>
      <Button onClick={() => play('Kéo')}>Kéo</Button>

      <h2>Kết quả: {result}</h2>

      <List
        header="Lịch sử ván đấu"
        dataSource={history}
        renderItem={(item) => (
          <List.Item>
            Bạn: {item.player} | Máy: {item.computer} | {item.result}
          </List.Item>
        )}
      />
    </Card>
  );
}