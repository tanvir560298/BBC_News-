const Categories = document.getElementById("Categories");
const newsContainer = document.getElementById("newsContainer");

const loadCategory = () => {
  fetch("https://news-api-fs.vercel.app/api/categories")
    .then((res) => res.json())
    .then((data) => getCategory(data.categories))
    .catch((err) => console.log(err));
};

const getCategory = (categories) => {
  Categories.innerHTML = "";

  categories.forEach((element) => {
    if (element.id == "main") {
      Categories.innerHTML += `
        <li id="${element.id}" class="border-b-4 border-red-400 hover:border-red-400 cursor-pointer">
        ${element.title}
        </li>
        `;
    } else {
      Categories.innerHTML += `
            <li id="${element.id}" class="border-b-4 border-transparent border-red-400 hover:border-red-400 cursor-pointer">
            ${element.title}
            </li>
            `;
    }
  });
};

Categories.addEventListener("click", (e) => {
  const clickedLi = e.target.closest("li");
  if (!clickedLi) return;
  console.log(clickedLi.id);

  const allLi = Categories.querySelectorAll("li");
  allLi.forEach((li) => li.classList.add("border-transparent"));

  clickedLi.classList.remove("border-transparent");
  loadNewsCategory(clickedLi.id);
});

const loadNewsCategory = (categoryId) => {
  fetch(`https://news-api-fs.vercel.app/api/categories/${categoryId}`)
    .then((res) => res.json())
    .then((data) => showNewsCategory(data.articles))
    .catch((err) => {
      console.log(err);
      showError();
    });
};

const showNewsCategory = (articles) => {
  newsContainer.innerHTML = "";
  console.log(articles.length);
  if (articles.length === 0) {
    newsContainer.classList.add("text-center");
    newsContainer.innerHTML += `
            <h1 class="mt-2 text-lg font-semibold">এই বিভাগে কোনো সংবাদ পাওয়া যায়নি</h1>
            `;
    return;
  }
  newsContainer.classList.remove("text-center");
  articles.forEach((article) => {
    const imgUrl = article.image.srcset[5].url;
   newsContainer.innerHTML += `
  <a href="./details.html?id=${article.id}" class="block">
    <div class="w-full max-w-sm h-[280px] flex flex-col bg-white p-3 rounded-lg shadow hover:shadow-lg transition">
      
      <div class="w-full h-40 overflow-hidden rounded">
        <img src="${imgUrl}" alt="" class="w-full h-full object-cover">
      </div>

      <h1 class="mt-2 text-md font-semibold line-clamp-2">
        ${article.title}
      </h1>

      <h2 class="mt-auto text-sm text-gray-500">
        ${article.time}
      </h2>

    </div>
  </a>
`;
  });
};
const showError = () => {
  newsContainer.innerHTML = `
        <h1 class="text-center mt-5 text-lg font-semibold">
        তথ্য পাওয়া যায়নি
        </h1>
        `;
};

loadCategory();
loadNewsCategory("main");
