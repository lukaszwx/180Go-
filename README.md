# 180 Go

Simulador web de receitas e custos para motoristas de aplicativo, feito em HTML, CSS e JavaScript, sem dependências externas.

## Como usar

Abra `index.html` no navegador ou execute `python -m http.server 8000` na pasta do projeto e acesse http://localhost:8000.

Informe distância total diária, número de corridas, horas trabalhadas, custo por quilômetro, valor médio recebido por corrida (após taxas da plataforma) e dias trabalhados no mês. Os valores iniciais de R$ 12 por corrida e 22 dias são exemplos editáveis.

## Fórmulas

- Receita diária = corridas × valor médio recebido.
- Custo diário = distância total × custo por km.
- Saldo diário = receita − custo.
- Saldo por hora = saldo diário ÷ horas trabalhadas.
- Saldo mensal = saldo diário × dias trabalhados.

Inclua todos os custos relevantes no custo por km. A projeção não considera despesas que não estejam representadas nos dados informados e não consulta mapas, tarifas ou demanda em tempo real.
