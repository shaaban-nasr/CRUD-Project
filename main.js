'use strict';

const STORAGE_KEY = 'products';
const MAX_COUNT = 99;
const INVALID_PRICE_TEXT = 'Enter a valid price';

const titleInput = document.getElementById('title');
const priceInput = document.getElementById('price');
const taxesInput = document.getElementById('taxes');
const adsInput = document.getElementById('ads');
const discountInput = document.getElementById('discount');
const totalEl = document.getElementById('total');
const countInput = document.getElementById('count');
const categoryInput = document.getElementById('category');
const submitBtn = document.getElementById('submit');
const deleteAllContainer = document.getElementById('delete-all');
const searchBox = document.getElementById('searchBox');
const searchTitleBtn = document.getElementById('search-title');
const searchCategoryBtn = document.getElementById('search-category');
const tableBody = document.getElementById('table');
const errorEl = document.getElementById('form-error');

let mode = 'create';
let indexForUpdating = null;
let searchMode = 'title';
let products = loadProducts();

function loadProducts() {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (!stored) return [];
        const parsed = JSON.parse(stored);
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function saveProducts() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}

function toNumber(value) {
    const num = Number(value);
    return Number.isFinite(num) ? num : 0;
}

function calculateTotal() {
    const price = toNumber(priceInput.value);
    if (price > 0) {
        const total = price + toNumber(taxesInput.value) + toNumber(adsInput.value) - toNumber(discountInput.value);
        totalEl.textContent = String(total);
        totalEl.style.background = 'green';
        return total;
    }

    totalEl.textContent = INVALID_PRICE_TEXT;
    totalEl.style.background = 'red';
    return null;
}

function setError(message) {
    errorEl.textContent = message;
}

function clearForm() {
    titleInput.value = '';
    priceInput.value = '';
    taxesInput.value = '';
    adsInput.value = '';
    discountInput.value = '';
    countInput.value = '';
    categoryInput.value = '';
    calculateTotal();
}

function buildProductFromForm() {
    const title = titleInput.value.trim().toLowerCase();
    const category = categoryInput.value.trim().toLowerCase();
    const price = toNumber(priceInput.value);

    if (!title) {
        setError('Please enter a product title.');
        titleInput.focus();
        return null;
    }

    if (price <= 0) {
        setError('Please enter a valid price greater than 0.');
        priceInput.focus();
        return null;
    }

    if (!category) {
        setError('Please enter a product category.');
        categoryInput.focus();
        return null;
    }

    const total = calculateTotal();
    if (total === null) {
        setError('Please enter a valid price.');
        return null;
    }

    setError('');
    return {
        title,
        price: priceInput.value,
        taxes: taxesInput.value || '0',
        ads: adsInput.value || '0',
        discount: discountInput.value || '0',
        total: String(total),
        category
    };
}

function handleSubmit() {
    const product = buildProductFromForm();
    if (!product) return;

    if (mode === 'create') {
        const rawCount = countInput.value.trim();
        const count = rawCount === '' ? 1 : Number(rawCount);

        if (!Number.isInteger(count) || count < 1 || count > MAX_COUNT) {
            setError(`Count must be a whole number between 1 and ${MAX_COUNT}.`);
            countInput.focus();
            return;
        }

        for (let i = 0; i < count; i++) {
            products.push({ ...product });
        }
    } else if (indexForUpdating !== null && indexForUpdating >= 0 && indexForUpdating < products.length) {
        products[indexForUpdating] = { ...product };
        resetToCreateMode();
    } else {
        setError('Unable to update the selected product.');
        resetToCreateMode();
        return;
    }

    saveProducts();
    clearForm();
    renderProducts(searchBox.value);
}

function resetToCreateMode() {
    mode = 'create';
    indexForUpdating = null;
    countInput.style.display = 'block';
    submitBtn.textContent = 'Create';
}

function createCell(text) {
    const td = document.createElement('td');
    td.textContent = String(text ?? '');
    return td;
}

function createActionButton(label, action, index, className) {
    const td = document.createElement('td');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = label;
    btn.className = className;
    btn.dataset.action = action;
    btn.dataset.index = String(index);
    td.appendChild(btn);
    return td;
}

function renderProducts(query = '') {
    calculateTotal();
    const normalizedQuery = query.trim().toLowerCase();
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < products.length; i++) {
        const item = products[i];
        const fieldValue = String(item[searchMode] ?? '').toLowerCase();
        if (normalizedQuery && !fieldValue.includes(normalizedQuery)) {
            continue;
        }

        const tr = document.createElement('tr');
        tr.appendChild(createCell(i + 1));
        tr.appendChild(createCell(item.title));
        tr.appendChild(createCell(item.price));
        tr.appendChild(createCell(item.taxes));
        tr.appendChild(createCell(item.ads));
        tr.appendChild(createCell(item.discount));
        tr.appendChild(createCell(item.total));
        tr.appendChild(createCell(item.category));
        tr.appendChild(createActionButton('Update', 'update', i, 'btn-update'));
        tr.appendChild(createActionButton('Delete', 'delete', i, 'btn-delete'));
        fragment.appendChild(tr);
    }

    tableBody.replaceChildren(fragment);
    renderDeleteAllButton();
}

function renderDeleteAllButton() {
    deleteAllContainer.replaceChildren();
    if (products.length === 0) return;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'btn-delete-all';
    btn.textContent = `Delete All (${products.length})`;
    btn.addEventListener('click', deleteAllProducts);
    deleteAllContainer.appendChild(btn);
}

function deleteProduct(index) {
    if (index < 0 || index >= products.length) return;
    products.splice(index, 1);

    if (mode === 'update' && indexForUpdating === index) {
        clearForm();
        resetToCreateMode();
    } else if (mode === 'update' && indexForUpdating !== null && index < indexForUpdating) {
        indexForUpdating -= 1;
    }

    saveProducts();
    renderProducts(searchBox.value);
}

function deleteAllProducts() {
    localStorage.removeItem(STORAGE_KEY);
    products = [];
    clearForm();
    resetToCreateMode();
    setError('');
    renderProducts(searchBox.value);
}

function startUpdateProduct(index) {
    const item = products[index];
    if (!item) return;

    titleInput.value = item.title;
    priceInput.value = item.price;
    taxesInput.value = item.taxes;
    adsInput.value = item.ads;
    discountInput.value = item.discount;
    categoryInput.value = item.category;
    calculateTotal();

    countInput.style.display = 'none';
    submitBtn.textContent = 'Update';
    mode = 'update';
    indexForUpdating = index;
    setError('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setSearchMode(newMode) {
    searchMode = newMode === 'category' ? 'category' : 'title';
    searchBox.placeholder = `Search by ${searchMode}`;
    searchBox.style.display = 'block';
    searchBox.focus();
    renderProducts(searchBox.value);
}

[priceInput, taxesInput, adsInput, discountInput].forEach((input) => {
    input.addEventListener('input', calculateTotal);
});

submitBtn.addEventListener('click', handleSubmit);

searchTitleBtn.addEventListener('click', () => setSearchMode('title'));
searchCategoryBtn.addEventListener('click', () => setSearchMode('category'));
searchBox.addEventListener('input', () => renderProducts(searchBox.value));

tableBody.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-action]');
    if (!button) return;

    const index = Number(button.dataset.index);
    if (!Number.isInteger(index)) return;

    if (button.dataset.action === 'update') {
        startUpdateProduct(index);
    } else if (button.dataset.action === 'delete') {
        deleteProduct(index);
    }
});

renderProducts();
