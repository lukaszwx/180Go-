"use strict";

// Calcula a projeção usando apenas as entradas informadas.
function calcular({km,corridas,horas,custoKm,valorCorrida,dias}){
  if (![km,corridas,horas,custoKm,valorCorrida,dias].every(Number.isFinite) || km<0 || !Number.isInteger(corridas) || corridas<0 || horas<=0 || horas>24 || custoKm<0 || valorCorrida<0 || !Number.isInteger(dias) || dias<1 || dias>31) {
    throw new Error("Confira os valores: use números não negativos, horas entre 0 e 24 (excluindo zero), e dias de 1 a 31.");
  }
  const receita=corridas*valorCorrida;
  const custo=km*custoKm;
  const saldo=receita-custo;
  const mensal=saldo*dias;
  const porHora=saldo/horas;
  if (![receita,custo,saldo,mensal,porHora].every(Number.isFinite)) throw new Error("Os valores informados são grandes demais.");
  return {receita,custo,saldo,mensal,porHora};
}

function iniciar(documento){
  const form=documento.getElementById("form");
  const resultado=documento.getElementById("resultado");
  const erro=documento.getElementById("erro");
  const ids=["km","corridas","horas","custoKm","valorCorrida","dias"];
  const moeda=new Intl.NumberFormat("pt-BR",{style:"currency",currency:"BRL"});
  form.addEventListener("input",()=>{
    resultado.hidden=true;
    erro.textContent="";
  });
  form.addEventListener("submit",evento=>{
    evento.preventDefault();
    erro.textContent="";
    resultado.hidden=true;
    try {
      const dados=Object.fromEntries(ids.map(id=>[id,documento.getElementById(id).valueAsNumber]));
      const valores=calcular(dados);
      for (const [id,valor] of Object.entries(valores)) {
        documento.getElementById(id).textContent=moeda.format(valor);
      }
      documento.getElementById("periodo").textContent=`Projeção para ${dados.dias} dia(s) de trabalho`;
      documento.getElementById("saldo").dataset.negativo=String(valores.saldo<0);
      resultado.hidden=false;
    } catch(e) {
      erro.textContent=e.message;
    }
  });
}

iniciar(document);
