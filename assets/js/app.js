const spread = document.getElementById("spread");

spread.innerHTML = [...spread.innerHTML].map(ele=>`<span>${ele} </span>`).join('');
  