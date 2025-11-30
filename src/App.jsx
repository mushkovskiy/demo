import { useState } from 'react';
import { Card, Space, Typography, Divider } from 'antd';
import BadButton from './components/BadButton';
import BadStatusButton from './components/BadStatusButton';

const { Title } = Typography;

function App() {
  const [currentStatus, setCurrentStatus] = useState('info');

  const statuses = ['success', 'error', 'warning', 'pending', 'loading', 'info'];

  const handleStatusButtonClick = () => {
    const currentIndex = statuses.indexOf(currentStatus);
    const nextIndex = (currentIndex + 1) % statuses.length;
    setCurrentStatus(statuses[nextIndex]);
  };

  return (
    <div style={{ padding: '40px', background: '#f0f2f5', minHeight: '100vh' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <Title level={1}>Демонстрация нарушения SOLID принципов</Title>
        
        <Card 
          title="BadButton - Single Responsibility Principle"
          style={{ marginBottom: '30px' }}
          bordered
        >
          <BadButton label="Мультифункциональная кнопка" />
        </Card>

        <Card 
          title="BadStatusButton - Open/Closed Principle"
          bordered
        >
          <Space direction="vertical" size="large" style={{ width: '100%' }}>
            <BadStatusButton 
              status={currentStatus}
              onClick={handleStatusButtonClick}
            />

            <Divider />
            
            {statuses.map((status) => (
              <BadStatusButton 
                key={status}
                status={status}
                onClick={() => console.log(`Клик по статусу: ${status}`)}
              />
            ))}
          </Space>
        </Card>
      </div>
    </div>
  );
}

export default App;
