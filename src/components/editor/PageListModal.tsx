import React, { Suspense } from "react";
import { Modal, Button, Card, Skeleton, ConfigProvider, message } from "antd";
import { usePageList } from "@/hooks/usePageList";
import { editorTheme } from "./theme";
import { useEditor } from "@craftjs/core";
import { loadPage, deletePage } from "@/api/pages";

const PageCard = React.lazy(() => import("./PageCard"));

interface PageListModalProps {
  isOpen: boolean;
  onNewPage: () => void;
  onPageSelect: (pageId: string) => void;
}

export const PageListModal: React.FC<PageListModalProps> = ({
  isOpen,
  onNewPage,
  onPageSelect,
}) => {
  const { pages, isLoading, error, refreshPages } = usePageList();
  const { actions } = useEditor((state) => ({
    enabled: state.options.enabled,
  }));

  const handleLoadPage = async (id: string) => {
    try {
      const response = await loadPage(id);
      
      if (response.success && response.page) {
        // O estado já vem descomprimido da API
        actions.deserialize(response.page.state);
        onPageSelect(id);
        
        // Notificar que uma página foi carregada (para o Header saber qual página está ativa)
        window.dispatchEvent(new CustomEvent('pageLoaded', { detail: { pageId: id } }));
        
        message.success('Página carregada com sucesso!');
      } else {
        message.error(response.error || 'Erro ao carregar página');
      }
    } catch (error) {
      console.error("Erro ao carregar a página:", error);
      message.error('Erro ao carregar página');
    }
  };

  const handleDeletePage = async (id: string, event: React.MouseEvent) => {
    event.stopPropagation();
    
    try {
      const response = await deletePage(id);
      
      if (response.success) {
        message.success('Página deletada com sucesso!');
        refreshPages(); // Atualizar a lista
      } else {
        message.error(response.error || 'Erro ao deletar página');
      }
    } catch (error) {
      console.error("Erro ao deletar página:", error);
      message.error('Erro ao deletar página');
    }
  };

  return (
    <ConfigProvider theme={editorTheme}>
      <Modal
        title="Páginas Criadas"
        open={isOpen}
        closable={false}
        maskClosable={false}
        footer={[
          <Button key="new" type="primary" onClick={onNewPage}>
            Criar Nova Página
          </Button>,
        ]}
        width={1200}
        styles={{ body: { height: 400 } }}
        style={{ top: 20 }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "16px",
            justifyContent: "start",
            height: "100%",
          }}
        >
          {isLoading &&
            Array(6)
              .fill(null)
              .map((_, index) => (
                <Card
                  key={index}
                  style={{ width: 250, height: 145 }}
                  cover={
                    <Skeleton.Image
                      style={{ width: 250, height: 145 }}
                      active
                    />
                  }
                />
              ))}

          {error && (
            <div style={{ width: '100%', textAlign: 'center', padding: '20px' }}>
              <p style={{ color: 'red' }}>Erro: {error}</p>
              <Button onClick={refreshPages}>Tentar novamente</Button>
            </div>
          )}

          {!isLoading && !error && Boolean(pages.length) &&
            pages.map((page: any) => (
              <Suspense
                key={page.id}
                fallback={
                  <Card
                    style={{ width: 250, height: 145 }}
                    cover={
                      <Skeleton.Image
                        style={{ width: 250, height: 145 }}
                        active
                      />
                    }
                  >
                    <Skeleton active paragraph={{ rows: 1 }} />
                  </Card>
                }
              >
                <PageCard
                  page={page}
                  onSelect={() => handleLoadPage(page.id)}
                  onDelete={(event) => handleDeletePage(page.id, event)}
                />
              </Suspense>
            ))}

          {!isLoading && !error && pages.length === 0 && (
            <div style={{ width: '100%', textAlign: 'center', padding: '40px' }}>
              <p>Nenhuma página salva ainda.</p>
              <p>Clique em "Criar Nova Página" para começar!</p>
            </div>
          )}
        </div>
      </Modal>
    </ConfigProvider>
  );
};
