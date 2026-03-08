document.addEventListener('DOMContentLoaded', () => {
    // Header shadow on scroll
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Animate progress circles on scroll
    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const circle = entry.target;
                const percentage = circle.getAttribute('data-percentage');
                circle.style.background = `conic-gradient(var(--accent-green) 0% ${percentage}%, var(--border-color) ${percentage}% 100%)`;
                circle.querySelector('span').textContent = percentage + '%';
                observer.unobserve(circle);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.circle-progress').forEach(circle => {
        observer.observe(circle);
    });

    // Buy Now button micro-animation
    const buyButtons = document.querySelectorAll('.btn.accent-btn, .buy-now-btn');
    buyButtons.forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            btn.style.boxShadow = '0 10px 30px rgba(165, 113, 100, 0.4)';
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.boxShadow = 'none';
        });

        btn.addEventListener('click', (e) => {
            e.preventDefault();
            alert('感谢您的关注！购买功能即将上线。祝您的植物茁壮成长！');
        });
    });

    // Order Form Handling
    const orderForm = document.getElementById('order-form');
    const orderList = document.getElementById('order-list');
    const emptyState = document.getElementById('empty-state');
    const paymentMethod = document.getElementById('payment-method');
    const paymentHint = document.getElementById('payment-hint');

    // Show/Hide payment hint based on selection
    paymentMethod.addEventListener('change', () => {
        if (paymentMethod.value) {
            paymentHint.style.display = 'block';
            paymentHint.textContent = `已选择 ${paymentMethod.value}。请将收据发送至 WhatsApp 确认`;
        } else {
            paymentHint.style.display = 'none';
        }
    });

    // Handle Form Submission
    orderForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('customer-name').value;
        const phone = document.getElementById('phone-number').value;
        const product = document.getElementById('product-name').value;
        const method = paymentMethod.value;

        // Create new table row
        const row = document.createElement('tr');
        row.className = 'fade-in';
        row.innerHTML = `
            <td>${name}</td>
            <td>${phone}</td>
            <td>${product}</td>
            <td>${method}</td>
        `;

        // Add to table
        orderList.appendChild(row);

        // Hide empty state
        emptyState.style.display = 'none';

        // Reset form
        orderForm.reset();
        paymentHint.style.display = 'none';

        // Success message
        alert('订单已成功添加到库中！');
    });

    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            if (this.classList.contains('buy-now-btn')) return;
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});
