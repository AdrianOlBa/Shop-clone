export function Checkout({ prices }: { prices: { [index: string]: number } }) {

    let subtotal: number = 0;
    for (let price of Object.values(prices)) {
        subtotal += price;
        console.log(price)
    }

    const tax = subtotal * 0.18;

    // Total final
    const total = subtotal + tax;

    return (
        <div className="w-full bg-white border border-gray-200 rounded-2xl p-5 shadow-xl flex flex-col gap-4">
            <h3 className="text-xl font-bold text-black">
                Order Summary
            </h3>
            <hr className="w-full"></hr>

           
            <div className="flex flex-col gap-2">
                <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Order subtotal</span>
                    <span className="font-semibold text-gray-800">${subtotal.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Taxes (18%)</span>
                    <span className="font-semibold text-gray-800">${tax.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-sm border-b border-gray-100 pb-3">
                    <span className="text-gray-500">Shipping</span>
                    <span className="text-green-600 font-medium">Free</span>
                </div>

                <div className="flex justify-between text-lg font-bold text-gray-900 pt-1">
                    <span>Total due</span>
                    <span className="text-black">${total.toFixed(2)}</span>
                </div>
            </div>

            {/* Purchase button */}
            <button
                className="w-full bg-primary hover:bg-primary/80  text-white py-3 rounded-xl font-medium transition-colors cursor-pointer shadow-md mt-1"
            >
                Proceed to checkout
            </button>
            <hr className="mt-3 w-full"></hr>

            {/* Suggestions and additional notes */}
            <div className="rounded-xl p-3.5 text-xs text-gray-500 flex flex-col gap-2 ">
                <p>
                    By proceeding to checkout, you agree to our <a href="#" className="text-blue-500 hover:underline">Terms of Service</a> and <a href="#" className="text-blue-500 hover:underline">Privacy Policy</a>.
                </p>
            </div>
        </div>
    );
}