<?php

 $this->layout("_theme",[]);

?>
<div class="content-wrapper">
        <aside class="sidebar">
  <div class="profile-section" >
        <img class="profile-photo"></img>   
        <h2 class="profile-name" id="profile-name"></h2>
        <p class="profile-role">Proprietário</p>
        <a href="<?=url("app/dono/")?>" class="sidebar-btn">Dashboard</a>
      </div>
      <div class="sidebar-section">
        <h3>Sistema</h3>
        <a href="<?=url("app/dono/funcionarios")?>" class="sidebar-btn">Funcionários</a>
        <a href="<?=url("app/dono/produtos")?>" class="sidebar-btn">Produtos</a>
        <a href="<?=url("app/dono/pedidos")?>" class="sidebar-btn">Pedidos</a>
        <a href="<?=url("app/dono/tarefas")?>" class="sidebar-btn">Tarefas</a>
        <a class="sidebar-btn" id="sair">Sair</a>
      </div>
    </aside>

    <main class="dashboard-container">
            <div class="section-header">
                <h2 class="titulo-secao">Gerenciamento de Produtos</h2>
            </div>

            <!--<div class="stats-grid">
                <div class="stat-card total">
                    <div class="stat-icon"><i class="fas fa-boxes"></i></div>
                    <h3 class="stat-number" id="total-products">2</h3>
                    <p class="stat-label">Total de Produtos</p>
                </div>
                <div class="stat-card low-stock">
                    <div class="stat-icon"><i class="fas fa-exclamation-triangle"></i></div>
                    <h3 class="stat-number" id="low-stock">1</h3>
                    <p class="stat-label">Estoque Baixo</p>
                </div>
                <div class="stat-card out-stock">
                    <div class="stat-icon"><i class="fas fa-times-circle"></i></div>
                    <h3 class="stat-number" id="out-stock">0</h3>
                    <p class="stat-label">Sem Estoque</p>
                </div>
            </div>-->

            <div class="fixed-form">
                <h3 class="form-title">Adicionar Novo Produto</h3>
                <form id="insumo-form">
                    <div class="form-grid">
                        <div class="form-group">
                            <label class="form-label">Nome do Produto</label>
                            <input type="text" class="form-input" name="name" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Categoria</label>
                            <select class="form-select" name="category_id" required>
                                <option value="">Selecione...</option>
                                <option value="3">Bebida</option>
                                <option value="2">Salgado</option>
                                <option value="1">Doce</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Quantidade</label>
                            <input type="number" class="form-input" min="0" step="0.01" name="stock_quantity" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Estoque Mínimo</label>
                            <input type="number" class="form-input" min="0" step="0.01" name="stock_min" required>
                        </div>
                    </div>
                    <div class="form-actions">
                        <button type="button" class="btn-cancel" id="cancel-btn">Limpar</button>
                        <button type="submit" class="btn-save">Salvar</button>
                    </div>
                </form>
            </div>

            <div class="search-filter">
                <input type="text" class="search-input" placeholder="Buscar produto...">
                <button class="search-btn">
                    <i class="fas fa-search"></i>
                </button>
                <select class="filter-select">
                    <option value="all">Todas as categorias</option>
                    <option value="doce">Doce</option>
                    <option value="salgado">Salgado</option>
                    <option value="bebida">Bebida</option>
                </select>
                <select class="filter-select">
                    <option value="all">Todos os status</option>
                    <option value="high">Estoque Alto</option>
                    <option value="low">Estoque Baixo</option>
                    <option value="out">Sem Estoque</option>
                </select>
            </div>

            <table class="insumos-table">
                <thead>
                    <tr>
                        <th>Produto</th>
                        <th>Categoria</th>
                        <th>Quantidade</th>
                        <th>Status</th>
                        <th>Ações</th>
                    </tr>
                </thead>
                <tbody id="products-tbody">
                    <!-- Produtos serão inseridos aqui -->
                </tbody>
            </table>
        </main>
  </div>
  <!-- Modal para Adicionar/Gerenciar Fotos -->
    <div class="modal" id="photoModal">
        <div class="modal-content">
            <button class="modal-close">
                <i class="fas fa-times"></i>
            </button>
            <h2 class="modal-title">Gerenciar Fotos - <span id="modal-product-name"></span></h2>
            
            <div class="photo-upload-section">
                <label class="photo-upload-label">
                    <i class="fas fa-camera"></i> Adicionar Fotos
                    <input type="file" class="photo-upload-input" id="photoInput" accept="image/*" multiple>
                </label>
                <p class="upload-hint">Você pode adicionar múltiplas fotos</p>
            </div>

            <div class="photo-preview-grid" id="photoPreview"></div>

            <div class="modal-actions">
                <button id="photo-btn-save" class="btn-save">Concluído</button>
            </div>
        </div>
    </div>

    <!-- Modal para Ver Detalhes do Produto -->
    <div class="modal" id="viewModal">
        <div class="modal-content modal-view">
            <button class="modal-close">
                <i class="fas fa-times"></i>
            </button>
            <h2 class="modal-title">Detalhes do Produto</h2>
            
            <div class="product-details">
                <div class="detail-row">
                    <span class="detail-label">Nome:</span>
                    <span class="detail-value" id="view-name">-</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Categoria:</span>
                    <span class="detail-value" id="view-category">-</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Quantidade:</span>
                    <span class="detail-value" id="view-quantity">-</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Estoque Mínimo:</span>
                    <span class="detail-value" id="view-min-stock">-</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Status:</span>
                    <span class="detail-value" id="view-status">-</span>
                </div>
            </div>

            <div class="product-photos-section">
                <div class="product-photos-grid" id="viewPhotosGrid"></div>
            </div>

            <div class="modal-actions">
                <button class="btn-cancel">Fechar</button>
            </div>
        </div>
    </div>

    <!-- Modal para visualizar imagem ampliada -->
    <div class="modal" id="imageModal">
        <div class="modal-image-wrapper">
            <button class="modal-close"">
                <i class="fas fa-times"></i>
            </button>
            <img id="modalImage" src="" alt="Imagem ampliada">
        </div>
    </div>
<?php  $this->start("specific-css"); ?>
<link rel="stylesheet" href="<?= url("assets/css/app/dono/add-products.css"); ?>">
<?php $this->end(); ?>

<?php  $this->start("specific-script"); ?>
<script type="module" src="<?= url('assets/js/app/dono/products.js') ?>"></script>
<?php $this->end(); ?>
