# Ciclo 045: teste

**Comportamento (README "mostra junto das opções"):** quando há explicação, a página mostra as quatro seções (conceitos, diferenças, relação com o projeto e diagrama) antes das opções, para a pessoa ler primeiro e decidir depois. O diagrama aparece como código Mermaid num `<pre class="mermaid">`, escapado como todo texto do agente.
**Arquivo do teste:** `test/pages.test.ts`
**Nome do teste:** `Página da decisão > mostra a explicação, com o diagrama como texto, junto das opções`
**Por que falha hoje:** `AssertionError: expected '<!DOCTYPE html>…' to contain 'Conceitos'`. A página ignora a explicação.
**Por que o diagrama vai como texto:** a página bloqueia scripts (CSP, ciclo 043) e o README não permite buscar nada fora da máquina, então não dá para carregar o Mermaid de um CDN. O código Mermaid é legível como texto. Desenhar o diagrama de verdade fica para um ciclo próprio (ver revisão).
**Fora do escopo deste ciclo:** desenhar o diagrama.
**Dúvidas para a pessoa:** nenhuma.
