{
  const code = 'jeeves'; 

  const counter = document.createElement('span');
  counter.id = 'visitors';
  counter.hidden = true; // stays hidden if the count can't be loaded
  document.querySelector('#clock').before(counter);

  fetch(`https://${code}.goatcounter.com/counter/TOTAL.json`)
    .then((response) => {
      if (!response.ok) throw new Error(response.status);
      return response.json();
    })
    .then((data) => {
      counter.textContent = `Visitors: ${data.count}`;
      counter.hidden = false;
    })
    .catch((error) => console.warn('Visitor counter unavailable:', error));
}