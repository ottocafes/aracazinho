/* ===== Pacote: o que este cliente recebe =====
   Trocar de cliente é trocar só este arquivo. Cidade, viagem e motor não mudam.
   cidades: nome do arquivo em municipios/, sem .js. A ordem é a das telas de escolha.
   viagens: nome do arquivo em viagens/, sem .js. Só entra viagem com pelo menos uma das pontas em cidades.
   mapa: nome do arquivo do mapa em relevo em viagens/, sem .js e sem o começo "mapa-". Sem ele, a escolha volta a ser por cartões.
   pecas: nome do arquivo das peças do mapa de abertura em viagens/, sem .js e sem o começo "pecas-". Precisa ter todas as cidades do pacote; sem ele, a abertura usa o mapa.
   guia: nome do arquivo do guia das cidades em viagens/, sem .js e sem o começo "guia-". Só aparece com duas cidades terminadas; precisa do mapa.
   acompanhamento: previsto, ainda não construído (várias partidas por aparelho e painel do professor).
     Fica desligado. Nada é enviado pela internet. */
window.PACOTE_DO_JOGO = {
  nome: "Caminho dos Romeiros",
  cidades: ["cajamar", "santana-de-parnaiba", "pirapora-do-bom-jesus"],
  viagens: ["santana-de-parnaiba--pirapora-do-bom-jesus", "cajamar--pirapora-do-bom-jesus"],
  mapa: "caminho-dos-romeiros",
  pecas: "caminho-dos-romeiros",
  guia: "caminho-dos-romeiros",
  acompanhamento: false
};
