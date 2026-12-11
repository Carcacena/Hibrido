function toggleRelatorios() {
    const painel = document.getElementById("submenuRelatorios");

    painel.style.display =
        painel.style.display === "block"
            ? "none"
            : "block";
}

function gerencialProdutos() {
    window.location.href =
	    "/relatorios/painelRelatoriosProdutos.html";
 }   
 
 function gerencialEntradas() {
     window.location.href = "/relatorios/painelRelatoriosEntradas.html?fase=entradas";
 }

 function gerencialSaidas() {
     window.location.href = "/relatorios/painelRelatorios.html?fase=saidas";
 }
 const painelRelatorios = document.getElementById("submenuRelatorios");
 const headerRelatorios = document.getElementById("submenuRelatoriosHeader");

 let arrastandoRelatorio = false;
 let offsetXRelatorio = 0;
 let offsetYRelatorio = 0;

 if (headerRelatorios && painelRelatorios) {
     headerRelatorios.addEventListener("mousedown", function (e) {
         arrastandoRelatorio = true;
         offsetXRelatorio = e.clientX - painelRelatorios.offsetLeft;
         offsetYRelatorio = e.clientY - painelRelatorios.offsetTop;
     });

     document.addEventListener("mousemove", function (e) {
         if (!arrastandoRelatorio) {
             return;
         }

         painelRelatorios.style.left = (e.clientX - offsetXRelatorio) + "px";
         painelRelatorios.style.top = (e.clientY - offsetYRelatorio) + "px";
     });

     document.addEventListener("mouseup", function () {
         arrastandoRelatorio = false;
     });
 }
