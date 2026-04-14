import { Button, Card, Input, Select, Table } from 'antd';
import { useState } from 'react';

const { Option } = Select;

interface Subject {
  id: string;
  name: string;
  credits: number;
}

interface Block {
  id: string;
  name: string;
}

interface Question {
  id: string;
  subject: string;
  block: string;
  content: string;
  difficulty: string;
}

export default function Bai2() {

  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [exam, setExam] = useState<Question[]>([]);

  const [subjectId, setSubjectId] = useState('');
  const [blockId, setBlockId] = useState('');

  const [questionContent, setQuestionContent] = useState('');
  const [difficulty, setDifficulty] = useState('');

  const addSubject = () => {
    setSubjects([...subjects,{
      id: Date.now().toString(),
      name: subjectId,
      credits: 3
    }]);
  };

  const addBlock = () => {
    setBlocks([...blocks,{
      id: Date.now().toString(),
      name: blockId
    }]);
  };

  const addQuestion = () => {

    setQuestions([
      ...questions,
      {
        id: Date.now().toString(),
        subject: subjectId,
        block: blockId,
        content: questionContent,
        difficulty
      }
    ]);
  };

  const createExam = () => {

    const easy = questions.filter(q=>q.difficulty === 'Dễ');

    if(easy.length === 0){
      alert('Không đủ câu hỏi');
      return;
    }

    setExam(easy.slice(0,3));
  };

  return (

    <Card title="Ngân hàng câu hỏi">

      <h3>Thêm môn học</h3>

      <Input
        placeholder="Tên môn"
        onChange={(e)=>setSubjectId(e.target.value)}
      />

      <Button onClick={addSubject}>Thêm</Button>

      <h3>Thêm khối kiến thức</h3>

      <Input
        placeholder="Tên khối"
        onChange={(e)=>setBlockId(e.target.value)}
      />

      <Button onClick={addBlock}>Thêm</Button>

      <h3>Thêm câu hỏi</h3>

      <Input
        placeholder="Nội dung câu hỏi"
        onChange={(e)=>setQuestionContent(e.target.value)}
      />

      <Select
        style={{width:200}}
        onChange={setDifficulty}
        placeholder="Độ khó"
      >
        <Option value="Dễ">Dễ</Option>
        <Option value="Trung bình">Trung bình</Option>
        <Option value="Khó">Khó</Option>
        <Option value="Rất khó">Rất khó</Option>
      </Select>

      <Button onClick={addQuestion}>Thêm câu hỏi</Button>

      <h3>Danh sách câu hỏi</h3>

      <Table
        dataSource={questions}
        columns={[
          {title:'Nội dung',dataIndex:'content'},
          {title:'Độ khó',dataIndex:'difficulty'},
          {title:'Môn',dataIndex:'subject'},
          {title:'Khối',dataIndex:'block'}
        ]}
      />

      <Button type="primary" onClick={createExam}>
        Tạo đề thi
      </Button>

      <h3>Đề thi</h3>

      <ul>
        {exam.map((q)=>(
          <li key={q.id}>{q.content}</li>
        ))}
      </ul>

    </Card>
  );
}