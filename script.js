const headers = document.querySelectorAll(".accordion-header");
const checkboxes = document.querySelectorAll("input[type=checkbox]");

headers.forEach(header => {
  header.addEventListener("click", () => {
    const body = header.nextElementSibling;
    body.style.display = body.style.display === "block" ? "none" : "block";
  });
});

checkboxes.forEach(cb => {
  cb.addEventListener("change", hitungTotal);
});

function hitungTotal() {
  let denda = 0, penjara = 0, impound = 0;

  checkboxes.forEach(cb => {
    if (cb.checked) {
      denda += parseInt(cb.dataset.denda);
      penjara += parseInt(cb.dataset.penjara);
      impound += parseInt(cb.dataset.impound);
    }
  });

  document.getElementById("totalDenda").innerText = denda;
  document.getElementById("totalPenjara").innerText = penjara;
  document.getElementById("totalImpound").innerText = impound;
}

document.getElementById("reset").addEventListener("click", () => {
  checkboxes.forEach(cb => cb.checked = false);
  hitungTotal();
});
