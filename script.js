document.getElementById('plant-quiz').addEventListener('submit', function(e) {
    e.preventDefault();

    const sunlight = document.getElementById('sunlight').value;
    const care = document.getElementById('care').value;
    const pet = document.getElementById('pet').value;

    let recommendation = "";

    // Quiz Matching Logic
    if (pet === "yes") {
        if (sunlight === "low") {
            recommendation = "<strong>Parlor Palm</strong> — Tolerates low light and safe for pets!";
        } else {
            recommendation = "<strong>Boston Fern or Calathea</strong> — Beautiful, pet-safe, and loves humidity.";
        }
    } else {
        if (care === "easy" && sunlight === "low") {
            recommendation = "<strong>Snake Plant or ZZ Plant</strong> — Virtually indestructible and thrives in low light!";
        } else if (sunlight === "high") {
            recommendation = "<strong>Succulents / Cacti or Succulent Mix</strong> — Loves sunny windows and minimal watering.";
        } else {
            recommendation = "<strong>Monstera Deliciosa</strong> — Iconic, fast-growing, and perfect for bright indirect light.";
        }
    }

    const resultDiv = document.getElementById('quiz-result');
    const resultContent = document.getElementById('result-content');

    resultContent.innerHTML = `<p style="font-size: 1.1rem; color: #2f855a;">${recommendation}</p>`;
    resultDiv.classList.remove('hidden');
});

// Calculate Price Dynamically with Add-ons
const priceDisplay = document.getElementById('total-price');
const sizeInputs = document.querySelectorAll('input[name="size"]');
const potAddon = document.getElementById('addon-pot');
const standAddon = document.getElementById('addon-stand');

function calculateTotal() {
    let basePrice = 0;
    sizeInputs.forEach(input => {
        if (input.checked) basePrice = parseFloat(input.value);
    });

    if (potAddon.checked) basePrice += parseFloat(potAddon.value);
    if (standAddon.checked) basePrice += parseFloat(standAddon.value);

    priceDisplay.textContent = basePrice.toFixed(2);
}

sizeInputs.forEach(input => input.addEventListener('change', calculateTotal));
potAddon.addEventListener('change', calculateTotal);
standAddon.addEventListener('change', calculateTotal);

// Add to Cart Action
document.getElementById('purchase-form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert(`Success! Monstera Deliciosa added to cart ($${priceDisplay.textContent})`);
});

// User Plant Tips Submission
document.getElementById('tip-form').addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('parent-name').value;
    const tipText = document.getElementById('parent-tip').value;
    const photoUrl = document.getElementById('parent-photo').value || 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=300';

    const feed = document.getElementById('tips-feed');
    const newTip = document.createElement('div');
    newTip.className = 'tip-card';
    newTip.innerHTML = `
        <img src="${photoUrl}" alt="User Plant">
        <div class="tip-content">
            <h4>${name}</h4>
            <p>"${tipText}"</p>
        </div>
    `;

    feed.prepend(newTip);
    this.reset();
});

document.addEventListener('DOMContentLoaded', () => {

    // Elements
    const purchaseForm = document.getElementById('purchase-form');
    const totalPriceElement = document.getElementById('total-price');
    const sizeRadios = document.querySelectorAll('input[name="size"]');
    const addonPot = document.getElementById('addon-pot');
    const addonStand = document.getElementById('addon-stand');
    
    const tipForm = document.getElementById('tip-form');
    const tipsFeed = document.getElementById('tips-feed');

    // 1. Dynamic Price Calculation Function
    function updatePrice() {
        let basePrice = 0;

        // Get selected plant size price
        sizeRadios.forEach(radio => {
            if (radio.checked) {
                basePrice = parseFloat(radio.value);
            }
        });

        // Add optional add-on prices if checked
        if (addonPot && addonPot.checked) {
            basePrice += parseFloat(addonPot.value);
        }

        if (addonStand && addonStand.checked) {
            basePrice += parseFloat(addonStand.value);
        }

        // Display formatted price with 2 decimal places
        totalPriceElement.textContent = basePrice.toFixed(2);
    }

    // Attach Event Listeners to Radio and Checkbox Options
    sizeRadios.forEach(radio => radio.addEventListener('change', updatePrice));
    if (addonPot) addonPot.addEventListener('change', updatePrice);
    if (addonStand) addonStand.addEventListener('change', updatePrice);

    // Initial price calculate call
    updatePrice();


    // 2. Handle Add to Cart Submission
    purchaseForm.addEventListener('submit', (e) => {
        e.preventDefault();

        let selectedSize = "";
        sizeRadios.forEach(radio => {
            if (radio.checked) {
                selectedSize = radio.getAttribute('data-size');
            }
        });

        const finalPrice = totalPriceElement.textContent;

        alert(`Added to Cart!\n\nProduct: Monstera Deliciosa\nSize: ${selectedSize}\nTotal Price: $${finalPrice}`);
    });


    // 3. Handle Community Plant Parent Tips Form Submission
    tipForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const nameInput = document.getElementById('parent-name').value;
        const tipInput = document.getElementById('parent-tip').value;
        const photoInput = document.getElementById('parent-photo').value;

        // Default placeholder image if user does not provide a photo URL
        const photoUrl = photoInput.trim() !== "" ? photoInput : "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?w=300";

        // Create new tip card element dynamically
        const newTipCard = document.createElement('div');
        newTipCard.classList.add('tip-card');

        newTipCard.innerHTML = `
            <img src="${photoUrl}" alt="User Plant Photo" onerror="this.src='https://images.unsplash.com/photo-1512428559087-560fa5ceab42?w=300'">
            <div class="tip-content">
                <h4>${escapeHTML(nameInput)}</h4>
                <p>"${escapeHTML(tipInput)}"</p>
            </div>
        `;

        // Prepend new tip to top of the feed
        tipsFeed.prepend(newTipCard);

        // Reset the form
        tipForm.reset();

        alert("Thank you! Your plant tip has been posted.");
    });

    // Helper Function to prevent basic XSS attacks
    function escapeHTML(str) {
        return str.replace(/[&<>'"]/g, 
            tag => ({
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                "'": '&#39;',
                '"': '&quot;'
            }[tag] || tag)
        );
    }
});

document.addEventListener("DOMContentLoaded", () => {
  // 1. Interactive Tabs Logic
  const tabButtons = document.querySelectorAll(".tab-btn");
  const tabContents = document.querySelectorAll(".tab-content");

  tabButtons.forEach(button => {
    button.addEventListener("click", () => {
      // Remove active class from all buttons and contents
      tabButtons.forEach(btn => btn.classList.remove("active"));
      tabContents.forEach(content => content.classList.remove("active"));

      // Add active class to clicked button and target content
      button.classList.add("active");
      const targetTab = button.getAttribute("data-tab");
      document.getElementById(targetTab).classList.add("active");
    });
  });

  // 2. Animated Counter for Stats
  const counters = document.querySelectorAll(".counter");
  counters.forEach(counter => {
    const updateCount = () => {
      const target = +counter.getAttribute("data-target");
      const count = +counter.innerText;
      const speed = 200; // lower is faster
      const increment = target / speed;

      if (count < target) {
        counter.innerText = Math.ceil(count + increment);
        setTimeout(updateCount, 20);
      } else {
        counter.innerText = target;
      }
    };
    updateCount();
  });
});

function handleSubmit(event) {
  event.preventDefault(); // Page reload hoba atkay

  // JS Browser Alert Popup
  alert("✅ Form Submitted Successfully!\n\nThank you for reaching out to Plant Parent Co. Our experts will get back to you within 24 hours.");

  // Input fields clear kora
  document.getElementById("contactForm").reset();
}

function updateDateTime() {
  const now = new Date();

  // Date format: e.g., "Saturday, August 22, 2026"
  const dateOptions = { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  };
  const formattedDate = now.toLocaleDateString('en-US', dateOptions);

  // Time format: e.g., "01:10:18 PM"
  const formattedTime = now.toLocaleTimeString('en-US');

  // HTML-e display korar jonno (HTML element-er id 'currentDateTime' hote hobe)
  const displayElement = document.getElementById('currentDateTime');
  if (displayElement) {
    displayElement.innerText = `${formattedDate} | ${formattedTime}`;
  }
}

// Protiti 1 second (1000ms) পর পর time update hobe
setInterval(updateDateTime, 1000);

// Page load hoba matro first time execute hobe
document.addEventListener("DOMContentLoaded", updateDateTime);

function updateDateTime() {
  const now = new Date();

  // Date format: e.g., "Saturday, August 22, 2026"
  const dateOptions = { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  };
  const formattedDate = now.toLocaleDateString('en-bd', dateOptions);

  
  const formattedTime = now.toLocaleTimeString('en-bd');

  
  const displayElement = document.getElementById('currentDateTime');
  if (displayElement) {
    displayElement.innerText = `${formattedDate} | ${formattedTime}`;
  }
}


setInterval(updateDateTime, 1000);

document.addEventListener("DOMContentLoaded", updateDateTime);