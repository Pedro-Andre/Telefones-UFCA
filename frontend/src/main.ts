import "./style.css";
import { getPhones } from "./services/api";
import type { Phone } from "./types/phone-type";
import { copyNumber } from "./utils/copy-number";

const appContent = document.querySelector<HTMLDivElement>("#content")!;
const prevBtn = document.querySelector<HTMLButtonElement>("#prev-btn")!;
const nextBtn = document.querySelector<HTMLButtonElement>("#next-btn")!;
const pageInfo = document.querySelector<HTMLSpanElement>("#page-info")!;

let currentPage = 1;
let totalPages = 1;

async function loadPhones(page = 1) {
  try {
    appContent.innerHTML = `<p class="load-text">Carregando telefones...</p>`;

    const response = await getPhones(page);
    const phones = response.data;

    currentPage = response.page;
    totalPages = response.totalPages;

    renderPhones(phones);
    upadatePagination();
  } catch (error) {
    appContent.innerHTML = `<p class="load-text">Erro ao carregar os dados! ${error}</p>`;
  }
}

function renderPhones(phones: Phone[]) {
  appContent.innerHTML = phones
    .map(
      (phone) => `
          <div class="card">
            <p class="id-location"><b>Und. Localizaçao:</b> ${phone.id_unidade_localizacao}</p>
            <p class="name-location">${phone.unidade_localizacao}</p>
            <div class="card-content">
              <p class="id-setor"><b>Setor:</b> ${phone.id_setor}</p>
              <p class="setor"><b>Ramal:</b> ${phone.setor}</p>
              <p class="contact-number"><b>Fone:</b> ${phone.numero || "Não informado"}</p>
              </div>
              <button class="copy-btn" data-phone="${phone.numero}">
                Copiar número
              </button>
          </div>
       `,
    )
    .join("");

  copyNumber();
}

function upadatePagination() {
  pageInfo.textContent = `Página ${currentPage} de ${totalPages}`;

  prevBtn.disabled = currentPage === 1;
  nextBtn.disabled = currentPage === totalPages;
}

prevBtn.addEventListener("click", () => {
  if (currentPage > 1) loadPhones(currentPage - 1);
});

nextBtn.addEventListener("click", () => {
  if (currentPage < totalPages) loadPhones(currentPage + 1);
});

loadPhones();
