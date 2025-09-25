function showToast() {
  const toast = document.getElementById('toast');
  toast.classList.remove('hidden');
  toast.classList.add('show');


  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      toast.classList.add('hidden');
    }, 500); 
  }, 3000);
}
