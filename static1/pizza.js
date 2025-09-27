 // Data
      const products = [
        {
          id: 1,
          name: 'Margherita',
          price: 8.99,
          category: 'Veg',
          img: './image1/p.jfif',
        },
        {
          id: 2,
          name: 'Pepperoni',
          price: 10.99,
          category: 'Non-Veg',
          img: './image1/p1.jfif',
        },
        {
          id: 3,
          name: 'Veggie Delight',
          price: 9.99,
          category: 'Veg',
          img: './image1/p2.jfif',
        },
        {
          id: 4,
          name: 'Four Cheese',
          price: 11.49,
          category: 'Cheesy',
          img: './image1/p3.avif',
        },
        {
          id: 5,
          name: 'Spicy Chicken',
          price: 12.49,
          category: 'Spicy',
          img: './image1/p4.avif',
        },
        {
          id: 6,
          name: 'BBQ Special',
          price: 13.99,
          category: 'Non-Veg',
          img: './image1/p5.avif',
        },
      ];

      const testimonials = [
        { text: 'Best pizza in town — crust is perfect!', author: 'Ali R.' },
        { text: 'Great value and lightning-fast delivery.', author: 'Sara K.' },
        {
          text: 'Loved the margherita — simple and fresh.',
          author: 'Ayesha K.',
        },
      ];

      const reviews = [
        {
          title: 'Great Taste',
          date: 'Jan 2025',
          text: 'Loved the margherita — simple and fresh.',
          stars: 5,
        },
        {
          title: 'Fast Delivery',
          date: 'Feb 2025',
          text: 'Arrived hot and on time.',
          stars: 4.5,
        },
        {
          title: 'Value',
          date: 'Mar 2025',
          text: 'Good portions for the price.',
          stars: 4,
        },
      ];

      // Cart
      let cart = JSON.parse(localStorage.getItem('pizzahouse_cart') || '[]');

      // Utils
      function showToast(message) {
        document.getElementById('toastBody').innerText = message;
        new bootstrap.Toast(document.getElementById('actionToast')).show();
      }

      // Render functions
      function renderProducts(list = products) {
        const grid = document.getElementById('productGrid');
        grid.innerHTML = '';
        list.forEach((p) => {
          const col = document.createElement('div');
          col.className = 'col-sm-6 col-md-4';
          col.innerHTML = `<div class="card card-product h-100"><img src="${
            p.img
          }" class="card-img-top" style="height:220px;object-fit:cover"><div class="card-body d-flex flex-column"><h5 class="card-title">${
            p.name
          }</h5><p class="text-muted small mb-2">${
            p.category
          }</p><div class="mt-auto d-flex justify-content-between align-items-center"><strong>$${p.price.toFixed(
            2
          )}</strong><div><button class="btn btn-sm btn-outline-primary me-2" onclick="openProduct(${
            p.id
          })">View</button><button class="btn btn-sm btn-success" onclick="addToCart(${
            p.id
          })">Add</button></div></div></div></div>`;
          grid.appendChild(col);
        });
      }

      function renderNewArrivals() {
        const arr = products.slice(0, 3);
        const g = document.getElementById('newArrivals');
        g.innerHTML = '';
        arr.forEach((p) => {
          const col = document.createElement('div');
          col.className = 'col-md-4';
          col.innerHTML = `<div class="card card-product"><img src="${
            p.img
          }" class="card-img-top" style="height:200px;object-fit:cover"><div class="card-body"><h6>${
            p.name
          }</h6><p class="small text-muted">$${p.price.toFixed(
            2
          )}</p></div></div>`;
          g.appendChild(col);
        });
      }

      function renderCategories() {
        const cats = ['All', ...new Set(products.map((p) => p.category))];
        const el = document.getElementById('categoryBtns');
        el.innerHTML = '';
        cats.forEach((c) => {
          const btn = document.createElement('button');
          btn.className = 'btn btn-outline-secondary category-btn';
          btn.innerText = c;
          btn.onclick = () => filterByCategory(c);
          el.appendChild(btn);
        });
      }

      function renderGallery() {
        const g = document.getElementById('galleryGrid');
        g.innerHTML = '';
        products
          .concat(products)
          .slice(0, 8)
          .forEach((p, i) => {
            const c = document.createElement('div');
            c.className = 'col-6 col-md-3';
            c.innerHTML = `<img src="${p.img}" class="rounded-3 shadow-sm" onclick="openProduct(${p.id})">`;
            g.appendChild(c);
          });
      }

      function renderTestimonials() {
        const inner = document.getElementById('testiInner');
        inner.innerHTML = '';
        testimonials.forEach((t, i) => {
          const div = document.createElement('div');
          div.className = 'carousel-item' + (i === 0 ? ' active' : '');
          div.innerHTML = `<div class="card p-4"><p>"${
            t.text
          }"</p><div class="d-flex align-items-center gap-3"><img src="https://i.pravatar.cc/60?img=${
            10 + i
          }" class="rounded-circle"><div><strong>${
            t.author
          }</strong><br><small class="text-muted">Customer</small></div></div></div>`;
          inner.appendChild(div);
        });
      }

      function renderReviews() {
        const g = document.getElementById('reviewGrid');
        g.innerHTML = '';
        reviews.forEach((r) => {
          const col = document.createElement('div');
          col.className = 'col-md-4';
          let stars = '';
          for (let i = 0; i < Math.floor(r.stars); i++)
            stars += '<i class="fa fa-star"></i>';
          if (r.stars % 1 !== 0)
            stars += '<i class="fa fa-star-half-stroke"></i>';
          col.innerHTML = `<div class="card p-3"><div class="d-flex justify-content-between"><div><strong>${r.title}</strong><div class="text-muted small">${r.date}</div></div><div class="text-warning">${stars}</div></div><p class="mt-2 small text-muted">${r.text}</p></div>`;
          g.appendChild(col);
        });
      }

      function openProduct(id) {
        const p = products.find((x) => x.id === id);
        if (!p) return;
        document.getElementById('pTitle').innerText = `${
          p.name
        } — $${p.price.toFixed(2)}`;
        document.getElementById('pImg').src = p.img;
        document.getElementById(
          'pDesc'
        ).innerHTML = `<p class='small text-muted'>Category: ${p.category}</p><p>Delicious pizza with fresh ingredients and handcrafted sauce.</p><div class='mt-3'><button class='btn btn-success' onclick='addToCart(${p.id})'>Add to cart</button></div>`;
        new bootstrap.Modal(document.getElementById('productModal')).show();
      }

      // Cart functions
      function updateCartCount() {
        document.getElementById('cartCount').innerText = cart.reduce(
          (s, i) => s + i.qty,
          0
        );
      }
      function renderCartItems() {
        const el = document.getElementById('cartItems');
        el.innerHTML = '';
        if (cart.length === 0) {
          el.innerHTML = '<p class="text-muted">Your cart is empty.</p>';
          document.getElementById('cartTotal').innerText = '$0.00';
          return;
        }
        cart.forEach((i) => {
          const div = document.createElement('div');
          div.className =
            'd-flex justify-content-between align-items-center mb-2';
          div.innerHTML = `<div><strong>${
            i.name
          }</strong><div class='small text-muted'>$${i.price.toFixed(2)} x ${
            i.qty
          }</div></div><div><button class='btn btn-sm btn-outline-secondary me-1' onclick='changeQty(${
            i.id
          },-1)'>-</button><button class='btn btn-sm btn-outline-secondary me-2' onclick='changeQty(${
            i.id
          },1)'>+</button><button class='btn btn-sm btn-danger' onclick='removeItem(${
            i.id
          })'><i class='fa fa-trash'></i></button></div>`;
          el.appendChild(div);
        });
        const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
        document.getElementById('cartTotal').innerText = '$' + total.toFixed(2);
      }

      function addToCart(id) {
        const p = products.find((x) => x.id === id);
        const it = cart.find((x) => x.id === id);
        if (it) it.qty++;
        else cart.push({ id: p.id, name: p.name, price: p.price, qty: 1 });
        localStorage.setItem('pizzahouse_cart', JSON.stringify(cart));
        updateCartCount();
        renderCartItems();
        showToast('Added to cart: ' + p.name);
      }
      function changeQty(id, delta) {
        const it = cart.find((x) => x.id === id);
        if (!it) return;
        it.qty += delta;
        if (it.qty <= 0) cart = cart.filter((x) => x.id !== id);
        localStorage.setItem('pizzahouse_cart', JSON.stringify(cart));
        renderCartItems();
        updateCartCount();
      }
      function removeItem(id) {
        cart = cart.filter((x) => x.id !== id);
        localStorage.setItem('pizzahouse_cart', JSON.stringify(cart));
        renderCartItems();
        updateCartCount();
        showToast('Item removed');
      }
      function checkout() {
        if (cart.length === 0) {
          showToast('Cart is empty');
          return;
        }
        cart = [];
        localStorage.removeItem('pizzahouse_cart');
        renderCartItems();
        updateCartCount();
        showToast('Thanks! Your order is placed (demo)');
      }

      // Filters, search, sort
      function filterByCategory(cat) {
        if (cat === 'All') renderProducts();
        else renderProducts(products.filter((p) => p.category === cat));
      }
      function sortProducts(dir) {
        const arr = [...products];
        arr.sort((a, b) =>
          dir === 'asc' ? a.price - b.price : b.price - a.price
        );
        renderProducts(arr);
      }
      function searchProducts() {
        const q = document
          .getElementById('searchBox')
          .value.trim()
          .toLowerCase();
        if (!q) return renderProducts();
        renderProducts(
          products.filter(
            (p) =>
              p.name.toLowerCase().includes(q) ||
              p.category.toLowerCase().includes(q)
          )
        );
      }

      // Subscribe
      function subscribeNow() {
        const email = document.getElementById('subscriberEmail').value;
        if (!email) return;
        document.getElementById('subscriberEmail').value = '';
        showToast('Subscribed: ' + email);
      }

      // Init
      (function init() {
        renderProducts();
        renderNewArrivals();
        renderCategories();
        renderGallery();
        renderTestimonials();
        renderReviews();
        cart = JSON.parse(localStorage.getItem('pizzahouse_cart') || '[]');
        updateCartCount();
        renderCartItems();
      })();