const newsDetails = document.getElementById("newsDetails");

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

console.log("ID:", id);

const loadNewsDetails = (newsId) => {
  fetch(`https://news-api-fs.vercel.app/api/news/${newsId}`)
    .then((res) => res.json())
    .then((data) => {
      console.log("full data:", data);
      showNewsDetails(data);
    })
    .catch((err) => {
      console.log(err);
      newsDetails.innerHTML = `
        <h1 class="text-center mt-5 text-lg font-semibold">
          তথ্য পাওয়া যায়নি
        </h1>
      `;
    });
};

const showNewsDetails = (article) => {
  console.log("article:", article);

  const imgUrl = article.image?.srcset?.[5]?.url || "";
  const title = article.title || "শিরোনাম পাওয়া যায়নি";
  const time = article.time || "";
  const details = article.description || article.summary || "বিস্তারিত তথ্য পাওয়া যায়নি";

  newsDetails.innerHTML = `
    <div class="bg-white rounded-lg shadow p-4 md:p-6">
      <div class="w-full h-64 md:h-96 overflow-hidden rounded-lg">
        <img src="${imgUrl}" alt="${title}" class="w-full h-full object-cover">
      </div>

      <h1 class="mt-4 text-2xl md:text-3xl font-bold">
        ${title}
      </h1>

      <h2 class="mt-2 text-sm text-gray-500">
        ${time}
      </h2>

      <p class="mt-4 text-base leading-7 text-gray-700">
        ${details}
      </p>
    </div>
  `;
};

loadNewsDetails(id);