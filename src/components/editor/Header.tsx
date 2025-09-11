import React, { useState, useEffect } from "react";
import { Button, Space, Modal, Form, Input, message, Dropdown, ConfigProvider } from "antd";
import { SaveOutlined, FolderOpenOutlined, DownOutlined } from "@ant-design/icons";
import type { MenuProps } from 'antd';
import { useEditor } from "@craftjs/core";
import { Logo } from "./Logo";
import { Redo, Undo } from "../icons";
import { savePage, updatePage, generateThumbnail } from "@/api/pages";

const Header: React.FC = () => {
  const { actions, query, canUndo, canRedo } = useEditor((state, query) => ({
    enabled: state.options.enabled,
    canUndo: state.options.enabled && query.history.canUndo(),
    canRedo: state.options.enabled && query.history.canRedo(),
  }));

  const [isSaveModalOpen, setIsSaveModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [form] = Form.useForm();
  const [currentPageId, setCurrentPageId] = useState<string | null>(null);

  // Escutar quando uma página é carregada
  useEffect(() => {
    const handlePageLoadedEvent = (event: CustomEvent) => {
      setCurrentPageId(event.detail.pageId);
    };

    window.addEventListener('pageLoaded', handlePageLoadedEvent as EventListener);
    
    return () => {
      window.removeEventListener('pageLoaded', handlePageLoadedEvent as EventListener);
    };
  }, []);

  const handleUndo = () => {
    actions.history.undo();
  };

  const handleRedo = () => {
    actions.history.redo();
  };

  const handleSave = async () => {
    if (currentPageId) {
      // Se já existe uma página salva, apenas atualiza
      try {
        setIsSaving(true);
        
        const state = query.serialize();
        const thumbnail = generateThumbnail(state);
        
        const response = await updatePage(currentPageId, {
          state: state,
          thumbnail: thumbnail
        });

        if (response.success) {
          message.success('Página salva com sucesso!');
        } else {
          message.error(response.error || 'Erro ao salvar página');
        }
      } catch (error) {
        console.error('❌ Erro ao salvar página:', error);
        message.error('Erro ao salvar página');
      } finally {
        setIsSaving(false);
      }
    } else {
      // Se não existe página salva, abre modal para salvar como novo
      setIsSaveModalOpen(true);
    }
  };

  const handleSaveSubmit = async (values: { title: string; description?: string }) => {
    try {
      setIsSaving(true);
      
      // Serializar o estado atual do editor
      const state = query.serialize();
      
      // Gerar thumbnail (por enquanto vazio, pode ser implementado depois)
      const thumbnail = generateThumbnail(state);
      
      // Salvar no banco SQLite
      const response = await savePage({
        title: values.title,
        description: values.description,
        state: state,
        thumbnail: thumbnail
      });

      if (response.success) {
        message.success('Página salva com sucesso!');
        setCurrentPageId(response.id || null);
        setIsSaveModalOpen(false);
        form.resetFields();
      } else {
        message.error(response.error || 'Erro ao salvar página');
      }
    } catch (error) {
      console.error('❌ Erro ao salvar página:', error);
      message.error('Erro ao salvar página');
    } finally {
      setIsSaving(false);
    }
  };

  const handleOpenPages = () => {
    // Esta função será implementada para abrir o modal de lista de páginas
    // Por enquanto, apenas um placeholder
    message.info('Funcionalidade de abrir páginas será implementada');
  };

  const handleSaveAs = () => {
    setIsSaveModalOpen(true);
  };

  const handleExport = () => {
    try {
      // Serializar o estado atual do editor
      const state = query.serialize();
      
      // Criar um blob com o JSON
      const blob = new Blob([JSON.stringify(state, null, 2)], {
        type: 'application/json'
      });
      
      // Criar URL para download
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `page-export-${new Date().toISOString().split('T')[0]}.json`;
      
      // Trigger download
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      
      message.success('Página exportada com sucesso!');
    } catch (error) {
      console.error('❌ Erro ao exportar página:', error);
      message.error('Erro ao exportar página');
    }
  };

  // Menu items para o dropdown do logo
  const logoMenuItems: MenuProps['items'] = [
    {
      key: 'save',
      label: 'Salvar',
      icon: <SaveOutlined />,
      onClick: handleSave,
    },
    {
      key: 'saveAs',
      label: 'Salvar Como...',
      icon: <SaveOutlined />,
      onClick: handleSaveAs,
    },
    {
      type: 'divider',
    },
    {
      key: 'export',
      label: 'Exportar',
      icon: <DownOutlined />,
      onClick: handleExport,
    },
  ];

  const headerStyles = {
    backgroundColor: "#434343",
    borderBottom: "1px solid #595959",
    color: "#fff",
    padding: "0 10px",
    height: "50px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  };

  return (
    <>
      <header style={headerStyles}>
        <ConfigProvider
          theme={{
            components: {
              Dropdown: {
                colorBgElevated: '#1f1f1f',
                colorText: '#ffffff',
                colorTextDescription: '#cccccc',
                colorBorder: '#434343',
                colorBgTextHover: 'rgba(255, 255, 255, 0.1)',
                colorBgTextActive: 'rgba(255, 255, 255, 0.2)',
              },
            },
          }}
        >
          <Dropdown
            menu={{ items: logoMenuItems }}
            trigger={['click']}
            placement="bottomLeft"
          >
          <Button
            type="text"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              height: '40px',
              padding: '8px 12px',
              color: '#fff',
              border: 'none',
              background: 'transparent',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
            }}
          >
            <Logo width={24} height={24} />
            <DownOutlined style={{ fontSize: '12px', color: '#fff' }} />
          </Button>
        </Dropdown>
        </ConfigProvider>
        <Space>
          <Button
            type="primary"
            title="Desfazer"
            icon={<Undo width="20" height="20" />}
            onClick={handleUndo}
            disabled={!canUndo}
          />
          <Button
            type="primary"
            title="Refazer"
            icon={<Redo width="20" height="20" />}
            onClick={handleRedo}
            disabled={!canRedo}
          />
          <Button icon={<FolderOpenOutlined />} onClick={handleOpenPages}>
            Abrir Páginas
          </Button>
        </Space>
      </header>

      {/* Modal para salvar página */}
      <Modal
        title="Salvar Página"
        open={isSaveModalOpen}
        onCancel={() => setIsSaveModalOpen(false)}
        footer={null}
        destroyOnClose
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSaveSubmit}
        >
          <Form.Item
            name="title"
            label="Título da Página"
            rules={[
              { required: true, message: 'Por favor, insira o título da página' },
              { min: 3, message: 'O título deve ter pelo menos 3 caracteres' }
            ]}
          >
            <Input placeholder="Digite o título da página" />
          </Form.Item>

          <Form.Item
            name="description"
            label="Descrição (opcional)"
          >
            <Input.TextArea 
              placeholder="Digite uma descrição para a página"
              rows={3}
            />
          </Form.Item>

          <Form.Item style={{ marginBottom: 0, textAlign: 'right' }}>
            <Space>
              <Button onClick={() => setIsSaveModalOpen(false)}>
                Cancelar
              </Button>
              <Button 
                type="primary" 
                htmlType="submit" 
                loading={isSaving}
                icon={<SaveOutlined />}
              >
                {isSaving ? 'Salvando...' : 'Salvar'}
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default Header;
