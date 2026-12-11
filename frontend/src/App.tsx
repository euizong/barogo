import { ConfigProvider, Layout, Typography, Card, Tag, Space } from 'antd';
import koKR from 'antd/locale/ko_KR';

const { Header, Content, Footer } = Layout;
const { Title, Paragraph } = Typography;

function App() {
  return (
    <ConfigProvider locale={koKR}>
      <Layout style={{ minHeight: '100vh' }}>
        <Header>
          <Title level={4} style={{ color: '#fff', margin: 0, lineHeight: '64px' }}>
            배달 플랫폼
          </Title>
        </Header>
        <Content style={{ padding: 24 }}>
          <Card title="로컬 초기 세팅" style={{ maxWidth: 720, margin: '0 auto' }}>
            <Space direction="vertical" size="middle">
              <Paragraph>
                React 19 + Ant Design 기본 화면입니다. 도메인 기능은 후속 구현 대상입니다.
              </Paragraph>
              <Space wrap>
                <Tag color="blue">React 19</Tag>
                <Tag color="geekblue">Ant Design 6</Tag>
                <Tag color="green">Spring Boot 3.4</Tag>
                <Tag color="orange">Temporal</Tag>
              </Space>
            </Space>
          </Card>
        </Content>
        <Footer style={{ textAlign: 'center' }}>배달 플랫폼 로컬 골격</Footer>
      </Layout>
    </ConfigProvider>
  );
}

export default App;
