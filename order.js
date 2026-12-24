         let cart = [];
        let cartCount = 0;
        let cartTotal = 0;

        function addToCart(name, price) {
            // Check if item already exists in cart
            const existingItem = cart.find(item => item.name === name);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    name: name,
                    price: price,
                    quantity: 1
                });
            }
            
            updateCartDisplay();
            showNotification(`${name} added to cart!`);
        }

        function removeFromCart(name) {
            const itemIndex = cart.findIndex(item => item.name === name);
            if (itemIndex > -1) {
                cart.splice(itemIndex, 1);
                updateCartDisplay();
                showNotification(`${name} removed from cart!`);
            }
        }

        function updateQuantity(name, change) {
            const item = cart.find(item => item.name === name);
            if (item) {
                item.quantity += change;
                if (item.quantity <= 0) {
                    removeFromCart(name);
                } else {
                    updateCartDisplay();
                }
            }
        }

                function updateCartDisplay() {
            cartCount = cart.reduce((total, item) => total + item.quantity, 0);
            cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
            
            document.getElementById('cartCount').textContent = cartCount;
            document.getElementById('cartTotal').textContent = `Total: $${cartTotal.toFixed(2)}`;
            
            const cartItemsDiv = document.getElementById('cartItems');
            cartItemsDiv.innerHTML = '';
            
            if (cart.length === 0) {
                cartItemsDiv.innerHTML = '<p style="text-align: center; color: #666; padding: 40px; font-style: italic;">Your cart is empty</p>';
            } else {
                cart.forEach(item => {
                    const itemDiv = document.createElement('div');
                    itemDiv.className = 'cart-item';
                    itemDiv.innerHTML = `
                        <div>
                            <strong style="color: #8b6914; font-size: 1.1rem;">${item.name}</strong><br>
                            <span style="color: #666;">$${item.price.toFixed(2)} each</span>
                        </div>
                        <div style="display: flex; align-items: center; gap: 15px;">
                            <button onclick="updateQuantity('${item.name}', -1)" style="background: #f0f0f0; border: none; border-radius: 50%; width: 35px; height: 35px; cursor: pointer; font-size: 16px; transition: all 0.3s ease;">−</button>
                            <span style="min-width: 25px; text-align: center; font-weight: bold; font-size: 1.1rem;">${item.quantity}</span>
                            <button onclick="updateQuantity('${item.name}', 1)" style="background: #f0f0f0; border: none; border-radius: 50%; width: 35px; height: 35px; cursor: pointer; font-size: 16px; transition: all 0.3s ease;">+</button>
                            <button onclick="removeFromCart('${item.name}')" style="background: #ff4757; color: white; border: none; border-radius: 8px; padding: 8px 15px; cursor: pointer; margin-left: 15px; transition: all 0.3s ease; font-size: 12px;">Remove</button>
                        </div>
                    `;
                    cartItemsDiv.appendChild(itemDiv);
                });
            }
        }

        function openCart() {
            document.getElementById('cartModal').style.display = 'block';
        }

        function closeCart() {
            document.getElementById('cartModal').style.display = 'none';
        }

        function checkout() {
            if (cart.length === 0) {
                showNotification('Your cart is empty!');
                return;
            }
            
            // Show thank you message
            showThankYouMessage();
            
            // Clear cart
            cart = [];
            updateCartDisplay();
            closeCart();
        }

        function showThankYouMessage() {
            const modal = document.getElementById('cartModal');
            const modalContent = modal.querySelector('.modal-content');
            
            modalContent.innerHTML = `
                <div style="text-align: center; padding: 40px 20px;">
                    <div style="font-size: 60px; margin-bottom: 20px;">🎉</div>
                    <h2 style="color: #d4a574; margin-bottom: 20px; font-size: 28px;">Thank You!</h2>
                    <p style="font-size: 18px; color: #666; margin-bottom: 15px;">Your order has been successfully placed.</p>
                    <p style="font-size: 16px; color: #888; margin-bottom: 30px;">Order Total: <strong style="color: #d4a574;">${cartTotal.toFixed(2)}</strong></p>
                    <p style="font-size: 14px; color: #999; margin-bottom: 30px;">We'll start preparing your delicious pastries right away!<br></p>
                    <button onclick="closeThankYou()" style="background: linear-gradient(135deg, #d4a574, #b8935a); color: white; border: none; padding: 15px 30px; border-radius: 25px; font-size: 16px; font-weight: bold; cursor: pointer; transition: all 0.3s ease;">Continue Shopping</button>
                </div>
            `;
        }

        function closeThankYou() {
            const modal = document.getElementById('cartModal');
            const modalContent = modal.querySelector('.modal-content');
            
            // Restore original cart modal content
            modalContent.innerHTML = `
                <div class="modal-header">
                    <h2>Your Order</h2>
                    <button class="close-btn" onclick="closeCart()">&times;</button>
                </div>
                <div id="cartItems"></div>
                <div class="cart-total" id="cartTotal">Total: $0.00</div>
                <button class="checkout-btn" onclick="checkout()">Proceed to Checkout</button>
            `;
            
            updateCartDisplay();
            closeCart();
        }

        function showNotification(message) {
            const notification = document.getElementById('notification');
            notification.textContent = message;
            notification.classList.add('show');
            
            setTimeout(() => {
                notification.classList.remove('show');
            }, 3000);
        }

        // Close modal when clicking outside
        window.onclick = function(event) {
            const modal = document.getElementById('cartModal');
            if (event.target === modal) {
                closeCart();
            }
        }

        // Initialize cart display
        updateCartDisplay();