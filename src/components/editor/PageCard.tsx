import React from "react";
import { Card, Button, Space } from "antd";
import { DeleteOutlined, EyeOutlined } from "@ant-design/icons";

const { Meta } = Card;

interface PageCardProps {
  page: {
    id: string;
    title: string;
    description?: string;
    thumbnail?: string;
    created_at: string;
    updated_at: string;
  };
  onSelect: () => void;
  onDelete?: (event: React.MouseEvent) => void;
}

const PageCard: React.FC<PageCardProps> = ({ page, onSelect, onDelete }) => (
  <Card
    hoverable
    style={{ width: 250, height: 220, marginBottom: 10, position: 'relative' }}
    cover={
      page.thumbnail ? (
        <img
          alt={page.title}
          src={`data:image/png;base64,${page.thumbnail}`}
          style={{ height: 145, objectFit: "cover" }}
        />
      ) : (
        <div
          style={{
            height: 145,
            backgroundColor: '#f0f0f0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#999'
          }}
        >
          Sem thumbnail
        </div>
      )
    }
    actions={[
      <Button
        key="view"
        type="primary"
        icon={<EyeOutlined />}
        size="small"
        onClick={onSelect}
      >
        Abrir
      </Button>,
      ...(onDelete ? [
        <Button
          key="delete"
          danger
          icon={<DeleteOutlined />}
          size="small"
          onClick={onDelete}
        >
          Deletar
        </Button>
      ] : [])
    ]}
  >
    <Meta 
      title={page.title} 
      description={page.description || `Criado em ${new Date(page.created_at).toLocaleDateString()}`}
    />
  </Card>
);

export default PageCard;
