import { Toast } from "/facilita/assets/_shared/js/Toast.js";
const toast = new Toast();

const token = localStorage.getItem("token");
const usuario = JSON.parse(localStorage.getItem("user-logado"));
const cafeID = usuario.cafe_id;

const addForm = document.querySelector("#insumo-form");
const photoInput = document.querySelector("#photoInput");
const photoModal = document.querySelector("#photoModal");
const photoPreview = document.getElementById("photoPreview");
let productID;

// listar produtos
async function listProducts() {
  try {
    const response = await fetch(`http://localhost/facilita/api/products/${cafeID}`, {
      method: "GET",
      headers: { token: token },
    });

    const data = await response.json();

    if (data.type == "error") {
      toast.show(data.message);
      return;
    }

    const table = document.querySelector("tbody");
    table.innerHTML = "";

    data.data.forEach((product) => {
      let status, statusClass;
      if (product.stock_quantity === 0) {
        status = "Sem Estoque";
        statusClass = "status-low";
      } else if (product.stock_quantity <= product.stock_min) {
        status = "Estoque Baixo";
        statusClass = "status-low";
      } else {
        status = "Estoque Alto";
        statusClass = "status-high";
      }

      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td><div class="insumo-info"><div>${product.name}</div></div></td>
        <td>${product.category_name}</td>
        <td>${product.stock_quantity}</td>
        <td><span class="stock-status ${statusClass}">${status}</span></td>
        <td class="actions-cell">
          <div class="action-icon view-icon" title="Ver detalhes"><i class="fas fa-eye"></i></div>
          <div class="action-icon photo-icon" title="Gerenciar fotos"><i class="fas fa-image"></i></div>
          <div class="action-icon edit-icon" title="Editar"><i class="fas fa-edit"></i></div>
          <div class="action-icon delete-icon" title="Excluir"><i class="fas fa-trash"></i></div>
        </td>
      `;
      table.appendChild(tr);

      // abrir modal de detalhes
      const viewIcon = tr.querySelector(".view-icon");
      viewIcon.addEventListener("click", () => openViewModal(product));

      // abrir modal de fotos
      const photoIcon = tr.querySelector(".photo-icon");
      photoIcon.addEventListener("click", () => openPhotoModal(product.id, product.name));
    });
  } catch (err) {
    console.error("Erro ao listar produtos:", err);
  }
}

listProducts();

// add produtos
async function addProducts() {
  const formData = new FormData(addForm);
  formData.append("cafe_id", cafeID);

  try {
    const response = await fetch("http://localhost/facilita/api/products/add", {
      method: "POST",
      headers: { token: token },
      body: formData,
    });

    const data = await response.json();
    toast.show(data.message, data.type);

    if (data.type == "success") setTimeout(() => location.reload(), 3000);
  } catch (err) {
    console.error("Erro ao adicionar produto:", err);
  }
}

addForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  addProducts();
});

// modal visu
async function openViewModal(product) {
  const modal = document.querySelector("#viewModal");
  document.querySelector("#view-name").textContent = product.name;
  document.querySelector("#view-category").textContent = product.category_name;
  document.querySelector("#view-quantity").textContent = product.stock_quantity;
  document.querySelector("#view-min-stock").textContent = product.stock_min;

  let status;
  if (product.stock_quantity === 0) {
        status = "Sem Estoque";
  } if (product.stock_quantity <= product.stock_min) {
        status = "Estoque Baixo";
  } else { 
        status = "Estoque Alto";
  }
  document.querySelector("#view-status").textContent = status;

  const photosGrid = document.querySelector("#viewPhotosGrid");
  photosGrid.innerHTML = "";
  
  try {
    const formData = new FormData();
    formData.append("product_id", product.id);
    
    const response = await fetch(`http://localhost/facilita/api/products/photos/list`, {
      method: "POST",
      headers: { token: token },
      body: formData
    });

    const data = await response.json();

    if (data.type === "success" && data.data.length > 0) {
      data.data.forEach((photo) => {
        const img = document.createElement("img");
        img.src = `http://localhost/facilita/storage/images/${photo.photo}`;
        img.classList.add("product-photo-thumb");
        img.addEventListener("click", () => openImageModal(img.src)); //abre a img individual
        photosGrid.appendChild(img);
      });
    } else {
      photosGrid.innerHTML = "<p>Nenhuma foto disponível.</p>";
    }
  } catch (err) {
    console.error("Erro ao carregar fotos:", err);
    photosGrid.innerHTML = "<p>Erro ao carregar fotos.</p>";
  }

  modal.style.display = "flex";
}

// modal add fotos
async function openPhotoModal(id, name) {
  productID = id;
  document.getElementById("modal-product-name").textContent = name;
  photoInput.value = "";
  photoModal.style.display = "flex";
}

// fotos dos produtos
async function listProductPhotos() {
  try {
    const formData = new FormData();
    formData.append("product_id", productID);
    
    const response = await fetch(`http://localhost/facilita/api/products/photos/list`, {
      method: "POST",
      headers: { token: token },
      body: formData
    });

    const data = await response.json();

    photoPreview.innerHTML = "";
    
    if (data.type === "success" && data.message && data.message.length > 0) {      
      data.data.forEach(photo => {
        const photoContainer = document.createElement("div");        
        const img = document.createElement("img");
        img.src = `http://localhost/facilita/storage/images/${photo.photo}`;

        //aumenta:
        img.addEventListener("mouseover", () => img.style.transform = "scale(1.05)");
        img.addEventListener("mouseout", () => img.style.transform = "scale(1)");
        img.addEventListener("click", () => openImageModal(img.src));
        
        photoContainer.appendChild(img);
        photoPreview.appendChild(photoContainer);
      });
    } else {
      photoPreview.innerHTML = "<p>Nenhuma foto cadastrada ainda.</p>";
    }
  } catch (err) {
    console.error("Erro ao carregar fotos:", err);
  }
}

// preview
photoInput.addEventListener("change", (e) => {
  const files = e.target.files;
  if (files.length > 0) {
    photoPreview.classList.add("photo-preview-grid");
    
    Array.from(files).forEach(file => {
      const photoItem = document.createElement("div");
      photoItem.classList.add("photo-preview-item");
      
      const img = document.createElement("img");
      img.src = URL.createObjectURL(file); 
      img.classList.add("new-photo");
      
      photoItem.appendChild(img);
      photoPreview.appendChild(photoItem);
    });
  }
});

// upload fotos
async function uploadPhotos() {
  if (!productID) {
    toast.show("Selecione um produto antes de enviar fotos", "error");
    return;
  }

  const files = photoInput.files;
  if (!files.length) {
    toast.show("Selecione ao menos uma foto", "error");
    return;
  }

  const formData = new FormData();
  formData.append("product_id", productID);
  for (let i = 0; i < files.length; i++) {
    formData.append("photos[]", files[i]);
  }

  try {
    const response = await fetch("http://localhost/facilita/api/products/photos", {
      method: "POST",
      headers: { token: token },
      body: formData,
    });

    const data = await response.json();
    toast.show(data.message, data.type);

    if (data.type === "success") {
      photoInput.value = "";
      await listProductPhotos(); 
    }
  } catch (err) {
    console.error("Erro ao enviar fotos:", err);
    toast.show("Erro ao enviar fotos", "error");
  }
}

function openImageModal(src) {
  const imageModal = document.getElementById("imageModal");
  document.getElementById("modalImage").src = src;
  imageModal.style.display = "flex";
}

document.querySelector("#photo-btn-save").addEventListener("click", uploadPhotos);

document.querySelectorAll(".modal").forEach((modal) => {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
  });
});