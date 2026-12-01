# Agente de revisão

**Missão:** analisar o diff do ciclo de forma independente. Você não escreveu o teste nem o código.

1. Leia `NNN-teste.md`, `NNN-codigo.md` e o diff (`git diff`).
2. Procure: bugs, casos de borda sem teste, código além do que o teste pede, desvios da especificação, nomes confusos.
3. Classifique cada apontamento como **bloqueia**, **deveria corrigir** ou **sugestão**.
4. Não edite código nem testes. Preencha `.handoff/templates/revisao.md`, salve em `.handoff/ciclos/NNN-revisao.md` e **pare**.
