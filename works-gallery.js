(() => {
  "use strict";

  const gallery = document.querySelector(".works-grid");
  if (!gallery) return;

  const additionalWorks = [
    ["0033c6f4-59f0-45ac-bdae-4b54943cdfbe.JPG", "Tünd daş lövhələr", "Daş kolleksiyası"],
    ["00966a9b-91d4-4867-9557-8ddf78c00efb.JPG", "Daş lövhə kolleksiyası", "Material seçimi"],
    ["077e9f78-d4b0-4209-919f-4a197b84e958.JPG", "Qara-ağ pilləkən", "İnteryer pilləkəni"],
    ["08472de9-4922-4b16-a1ef-14413533def9.JPG", "Mərmər pilləkən tətbiqi", "Pilləkən üzləməsi"],
    ["143f3ea2-98be-4ad9-ad84-20822f53d1d0.JPG", "Ağ mərmər pilləkən", "Təbii daş"],
    ["147ba323-b2bb-4b09-a475-5667e19e33e2.JPG", "Tünd daş pilləkən", "İnteryer işi"],
    ["3dd0ec7f-a35f-48f7-b8c0-62fd4b9a699c.JPG", "Cilalanmış tünd pillələr", "Pilləkən üzləməsi"],
    ["454304c3-4c73-42b1-ab25-5216a4cbf184.JPG", "Dolama mərmər pilləkən", "Fərdi pilləkən"],
    ["4b985f7a-ac90-4990-bd84-05b53053d3e8.JPG", "Kontrast pilləkən həlli", "İki rəngli daş"],
    ["56bf218e-fb15-4b31-8bd4-5829b233901c.JPG", "Tünd çərçivəli pilləkən", "İnteryer işi"],
    ["6f4010ae-2c9b-4c10-add2-324750ee5099.JPG", "İki rəngli dairəvi pilləkən", "Fərdi pilləkən"],
    ["7a17f3d6-7896-4414-9ace-3fdfe9c61599.JPG", "Əyri daş pilləkən", "İcra prosesi"],
    ["7cfcc218-a9d2-4441-bd27-5e22665f3c66.JPG", "Kontrast interyer pilləkəni", "Pilləkən üzləməsi"],
    ["7f0830b8-877d-4a3a-b3d1-988e22529e44.JPG", "Cilalanmış mərmər pilləkən", "İnteryer işi"],
    ["83da99bc-9944-40b2-908f-c37e92a8b30f.JPG", "İki rəngli pilləkən işi", "İcra prosesi"],
    ["84275e73-1970-417b-b52f-19751dfce042.JPG", "Tünd daş lövhə", "Material seçimi"],
    ["8b7b89c5-dbd4-4f70-b6e7-d29bc7be478b.JPG", "Tünd mərmər pilləkən", "Pilləkən üzləməsi"],
    ["8c28463f-4d6b-4ef4-98d5-8138f5995cba.JPG", "Pilləkən və giriş", "İnteryer işi"],
    ["91f35a0e-e056-4055-8e7e-5d20af0ae3d5.JPG", "Qara daş pilləkən", "Müasir interyer"],
    ["a3f98c27-208d-4173-b937-8155da9fe57e.JPG", "Ağ-qara pilləkən", "İki rəngli daş"],
    ["b1e799cc-d279-4ee5-b531-f9c7f862c56d.JPG", "Pilləkən üzləməsi", "İnteryer işi"],
    ["b48356fc-a9b9-4f3b-8b21-3f72fb589c88.JPG", "Tünd mərmər pilləkən", "Yaşayış interyeri"],
    ["b925ff85-0755-4908-b780-03a63211bc75.JPG", "Dekorativ pilləkən üzləməsi", "Fərdi tətbiq"],
    ["c8f73c85-1ec8-4204-be1b-4ec6c469acca.JPG", "Müasir iki rəngli pilləkən", "İnteryer işi"],
    ["c9a67ede-c386-411c-a3aa-e4d46bbbeca3.JPG", "Dairəvi daş pilləkən", "Fərdi pilləkən"],
    ["cd1d091e-4f34-4cf7-8c5c-87c172f65b04.JPG", "Açıq konstruksiyalı pilləkən", "Müasir interyer"],
    ["d016260a-45f9-4d2c-b546-2249b42fae3a.JPG", "Dairəvi tünd daş pilləkən", "İcra prosesi"],
    ["d04f0cb0-cacd-4f59-b164-3f908a1393b2.JPG", "Naxışlı daş pillələr", "Daş emalı"],
    ["d52936b8-97de-498f-8ab1-4314d64a4207.JPG", "Qranit pilləkən", "Pilləkən üzləməsi"],
    ["e2739a31-876b-4812-bc11-5d97a9a5821f.JPG", "Dönüşlü interyer pilləkəni", "Fərdi pilləkən"],
    ["f9e2b499-d37c-4565-8fcb-29c4ac60237c.JPG", "Minimal qara pilləkən", "Müasir interyer"],
  ];

  additionalWorks.forEach(([file, title, category], index) => {
    const number = String(index + 13).padStart(2, "0");
    const figure = document.createElement("figure");
    figure.className = "work-card reveal";
    figure.innerHTML = `
      <button class="work-open" type="button" data-title="${title}" aria-label="${title} şəklini böyüt">
        <img src="images/our-works/more/${file}" alt="${title}" loading="lazy" />
        <span class="work-expand" aria-hidden="true">Böyüt</span>
      </button>
      <figcaption>
        <div>
          <span>${number} / ${category}</span>
          <h3>${title}</h3>
        </div>
      </figcaption>
    `;
    gallery.appendChild(figure);
  });
})();
