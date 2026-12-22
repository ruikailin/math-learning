(() => {
  const form=document.getElementById("quiz");
  const result=document.getElementById("result");
  const questions=[...form.querySelectorAll(".question")];
  form.addEventListener("submit", e => {
    e.preventDefault();
    let score=0;
    questions.forEach(q=>{
      const options=[...q.querySelectorAll("input")];
      const selected=options.find(x=>x.checked);
      const correct=Number(q.dataset.answer);
      options.forEach((input,i)=>{
        input.closest("label").classList.remove("good","wrong");
        if(i===correct) input.closest("label").classList.add("good");
        if(input.checked && i!==correct) input.closest("label").classList.add("wrong");
      });
      const right=selected && Number(selected.value)===correct;
      if(right) score++;
      const feedback=q.querySelector(".feedback");
      feedback.textContent=(right?"Correct! ":"Not quite. ")+q.dataset.explanation;
      feedback.hidden=false;
    });
    result.textContent="Score: "+score+" / "+questions.length;
    result.hidden=false;
  });
  form.addEventListener("reset", ()=>{
    questions.forEach(q=>{
      q.querySelectorAll("label").forEach(el=>el.classList.remove("good","wrong"));
      q.querySelector(".feedback").hidden=true;
    });
    result.hidden=true;
  });
})();