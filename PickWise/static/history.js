const videosContainer = document.querySelector('.videos-container');

// Log h to debug
console.log("Data in h:", h);

if (Array.isArray(h) && h.length !== 0) {
  videosContainer.innerHTML = h.map(e => {
    const total = e[3] + e[4] + e[5] + e[6];
    e[3] = (e[3] * 100 / total).toFixed(2);
    e[4] = (e[4] * 100 / total).toFixed(2);
    e[5] = (e[5] * 100 / total).toFixed(2);
    e[6] = (e[6] * 100 / total).toFixed(2);
    return `
      <div class="card video-card">
        <img src="${e[2]}" alt="" class="video-img">
        <a href="${e[1]}" class="video-link"><p class="video-title">${e[0]}</p></a>
        <div class="res-container">
          <div class="res">
            <svg width="22px" height="22px" viewBox="0 0 24.00 24.00" fill="none" xmlns="http://www.w3.org/2000/svg" transform="rotate(0)"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path fill-rule="evenodd" clip-rule="evenodd" d="M15.9 4.5C15.9 3 14.418 2 13.26 2c-.806 0-.869.612-.993 1.82-.055.53-.121 1.174-.267 1.93-.386 2.002-1.72 4.56-2.996 5.325V17C9 19.25 9.75 20 13 20h3.773c2.176 0 2.703-1.433 2.899-1.964l.013-.036c.114-.306.358-.547.638-.82.31-.306.664-.653.927-1.18.311-.623.27-1.177.233-1.67-.023-.299-.044-.575.017-.83.064-.27.146-.475.225-.671.143-.356.275-.686.275-1.329 0-1.5-.748-2.498-2.315-2.498H15.5S15.9 6 15.9 4.5zM5.5 10A1.5 1.5 0 0 0 4 11.5v7a1.5 1.5 0 0 0 3 0v-7A1.5 1.5 0 0 0 5.5 10z" fill="#000000"></path></g></svg>
            <p>${e[3]}%</p>
          </div>
          <div class="res">
            <svg width="22px" height="22px" viewBox="0 0 24.00 24.00" fill="none" xmlns="http://www.w3.org/2000/svg" transform="rotate(180)"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path fill-rule="evenodd" clip-rule="evenodd" d="M15.9 4.5C15.9 3 14.418 2 13.26 2c-.806 0-.869.612-.993 1.82-.055.53-.121 1.174-.267 1.93-.386 2.002-1.72 4.56-2.996 5.325V17C9 19.25 9.75 20 13 20h3.773c2.176 0 2.703-1.433 2.899-1.964l.013-.036c.114-.306.358-.547.638-.82.31-.306.664-.653.927-1.18.311-.623.27-1.177.233-1.67-.023-.299-.044-.575.017-.83.064-.27.146-.475.225-.671.143-.356.275-.686.275-1.329 0-1.5-.748-2.498-2.315-2.498H15.5S15.9 6 15.9 4.5zM5.5 10A1.5 1.5 0 0 0 4 11.5v7a1.5 1.5 0 0 0 3 0v-7A1.5 1.5 0 0 0 5.5 10z" fill="#000000"></path></g></svg>
            <p>${e[4]}%</p>
          </div>
          <div class="res">
            <h1>-</h1>
            <p>${e[5]}%</p>
          </div>
          <div class="res">
            <h3>?!</h3>
            <p>${e[6]}%</p>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

console.log(typeof(h))