(() => {
  const cart = new Map();
  const dialog = document.querySelector("#order-cart");
  const launcher = document.querySelector("#view-cart");
  const lines = document.querySelector("#cart-lines");
  const message = document.querySelector("#cart-message");
  const finish = document.querySelector("#finish-order");
  const money = cents => (cents / 100).toLocaleString("en-US", {
    style: "currency", currency: "USD"
  });

  function button(label, action, accessibleName = label) {
    const control = document.createElement("button");
    control.type = "button";
    control.textContent = label;
    control.setAttribute("aria-label", accessibleName);
    control.addEventListener("click", action);
    return control;
  }

  function selector(label, choices) {
    const select = document.createElement("select");
    select.setAttribute("aria-label", label);
    for (const choice of choices) select.add(new Option(choice, choice));
    return select;
  }

  function renderCart() {
    lines.replaceChildren();
    let count = 0;
    let total = 0;
    for (const [key, item] of cart) {
      const subtotal = item.price * item.quantity;
      count += item.quantity;
      total += subtotal;
      const row = document.createElement("li");
      const title = document.createElement("strong");
      title.textContent = item.label;
      const detail = document.createElement("span");
      detail.textContent = item.quantity + " × " + money(item.price) + " = " + money(subtotal);
      const controls = document.createElement("div");
      for (const [symbol, delta, action] of [["−", -1, "Decrease"], ["+", 1, "Increase"]]) {
        controls.append(button(symbol, () => {
          const index = Array.from(lines.children).indexOf(row);
          item.quantity += delta;
          if (item.quantity === 0) cart.delete(key);
          renderCart();
          const next = lines.children[Math.min(index, lines.children.length - 1)];
          (next?.querySelectorAll("button")[delta < 0 ? 0 : 1] ||
            dialog.querySelector(".cart-close")).focus();
        }, action + " quantity of " + item.label));
      }
      row.append(title, detail, controls);
      lines.append(row);
    }
    document.querySelector("#cart-total").textContent = money(total);
    launcher.textContent = "View cart · " + count + " · " + money(total);
    finish.disabled = !count;
    message.textContent = count ? count + (count === 1 ? " drink" : " drinks") : "Your cart is empty.";
  }

  for (const card of document.querySelectorAll(".menu-item")) {
    const name = card.querySelector("h3").textContent;
    // Read the listed sizes and keep all calculations in integer cents.
    const prices = new Map();
    for (const match of card.querySelector(".price").textContent.matchAll(/([ML]) \$(\d+)\.(\d{2})/g)) {
      prices.set(match[1], Number(match[2]) * 100 + Number(match[3]));
    }
    const controls = document.createElement("div");
    controls.className = "drink-order";
    const sizes = selector("Size for " + name, prices.keys());
    const flavors = card.querySelector(".flavor-choices");
    const flavor = flavors && selector("Flavor for " + name, flavors.textContent.split(/, | or /));
    if (flavor) controls.append(flavor);
    if (prices.size > 1) controls.append(sizes);
    controls.append(button("Add to cart", () => {
      const size = sizes.value;
      const label = [name, flavor?.value, size].filter(Boolean).join(" · ");
      const item = cart.get(label) || { label, price: prices.get(size), quantity: 0 };
      item.quantity++;
      cart.set(label, item);
      renderCart();
    }, "Add " + name + " to cart"));
    card.append(controls);
  }

  launcher.addEventListener("click", () => dialog.showModal());
  finish.addEventListener("click", () => {
    const total = document.querySelector("#cart-total").textContent;
    cart.clear();
    renderCart();
    message.textContent = "Demo order complete. Your order total was " + total + ".";
    dialog.querySelector(".cart-close").focus();
  });
})();
