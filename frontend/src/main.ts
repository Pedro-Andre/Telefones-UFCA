import "./style.css";
import { getPhones } from "./services/api";
import type { Phone } from "./types/phone-type";

const appContent = document.querySelector<HTMLDivElement>("#content")!;

async function loadPhones() {
  try {
    appContent.innerHTML = `<p class="load-text">Carregando telefones...</p>`;

    const response = await getPhones();
    const phones = response.data;

    appContent.innerHTML = phones
      .map(
        (phone: Phone) => `
        <div class="card">
        <p class="id-location"><b>Und. Localizaçao:</b> ${phone.id_unidade_localizacao}</p>
        <p class="name-location">${phone.unidade_localizacao}</p>
        <div class="card-content">
          <p class="id-setor"><b>Setor:</b> ${phone.id_setor}</p>
          <p class="setor"><b>Ramal:</b> ${phone.setor}</p>
          <p class="contact-number"><b>Fone:</b> ${phone.numero || "Não informado"}</p>
        </div>
      </div>
       `,
      )
      .join("");
  } catch (error) {
    appContent.innerHTML = `<p class="load-text">Erro ao carregar os dados! ${error}</p>`;
  }
}

loadPhones();
