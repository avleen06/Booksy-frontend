

// import React, { useState } from 'react';
// import UserAPIService from '../../../../../../services/user_service';
// import { toast } from 'sonner';
// import { useNavigate } from 'react-router-dom';
// import { LoadingButton } from '../../../../../../shared/helpers/helper';
// import {
//     PayPalScriptProvider,
//     PayPalButtons
// } from "@paypal/react-paypal-js";

// export const Step1 = ({ productId }) => {

//     const [formData, setFormData] = useState({
//         email: "",
//         mobileno: "",
//         address: ""
//     });

//     const [isLoading, setIsLoading] = useState(false);
//     const [paymentMethod, setPaymentMethod] = useState("cod");

//     const userId = localStorage.getItem("userId");
//     const navigate = useNavigate();

//     // Handle Input Change
//     const handleChange = (e) => {
//         const { name, value } = e.target;

//         setFormData((prev) => ({
//             ...prev,
//             [name]: value
//         }));
//     };

//     // Validation
//     const validation = () => {

//         if (
//             !formData.email ||
//             !formData.mobileno ||
//             !formData.address
//         ) {
//             toast.error("Please fill all required fields");
//             return false;
//         }

//         if (!/\S+@\S+\.\S+/.test(formData.email)) {
//             toast.error("Invalid email address");
//             return false;
//         }

//         if (!/^\d{10}$/.test(formData.mobileno)) {
//             toast.error("Mobile number must be 10 digits");
//             return false;
//         }

//         return true;
//     };

//     // Place Order Function
//     const placeOrder = async () => {

//         const { mobileno, address } = formData;

//         if (productId) {

//             await UserAPIService.buyNow({
//                 productId,
//                 address,
//                 mobileno,
//                 userId
//             });

//             toast.success("Order placed successfully");

//         } else {

//             await UserAPIService.placeCartOrder({
//                 address,
//                 mobileno,
//                 userId
//             });

//             toast.success("Cart order placed successfully");
//         }

//         reset();
//         navigate("/");
//     };

//     // COD Submit
//     const handleSubmit = async (e) => {

//         e.preventDefault();

//         if (!validation()) return;

//         try {

//             setIsLoading(true);

//             await placeOrder();

//         } catch (error) {

//             console.log(error);
//             toast.error("Order failed");

//         } finally {

//             setIsLoading(false);
//         }
//     };

//     // Reset Form
//     const reset = () => {
//         setFormData({
//             email: "",
//             mobileno: "",
//             address: ""
//         });
//     };

//     return (
//         <div>

//             <h4>Personal Information</h4>

//             <form className="form" onSubmit={handleSubmit}>

//                 {/* Email */}
//                 <div className="mb-3">
//                     <label htmlFor="email" className="col-md-12">
//                         Email
//                     </label>

//                     <input
//                         type="email"
//                         name="email"
//                         id="email"
//                         className="col-md-12"
//                         value={formData.email}
//                         onChange={handleChange}
//                         required
//                     />
//                 </div>

//                 {/* Mobile */}
//                 <div className="mb-3">
//                     <label htmlFor="mobileno" className="col-md-12">
//                         Mobile Number
//                     </label>

//                     <input
//                         type="tel"
//                         name="mobileno"
//                         id="mobileno"
//                         className="col-md-12"
//                         value={formData.mobileno}
//                         onChange={handleChange}
//                         required
//                     />
//                 </div>

//                 {/* Address */}
//                 <div className="mb-3">
//                     <label htmlFor="address" className="col-md-12">
//                         Address
//                     </label>

//                     <textarea
//                         name="address"
//                         id="address"
//                         className="col-md-12"
//                         style={{ height: "40px" }}
//                         value={formData.address}
//                         onChange={handleChange}
//                         required
//                     />
//                 </div>

//                 {/* Payment Method */}
//                 <div className="mb-3">

//                     <h5>Payment Method</h5>

//                     {/* COD */}
//                     <div className="form-check">
//                         <input
//                             type="radio"
//                             id="cod"
//                             name="paymentMethod"
//                             value="cod"
//                             checked={paymentMethod === "cod"}
//                             onChange={(e) =>
//                                 setPaymentMethod(e.target.value)
//                             }
//                         />

//                         <label
//                             htmlFor="cod"
//                             className="ms-2"
//                         >
//                             Cash on Delivery
//                         </label>
//                     </div>

//                     {/* Online */}
//                     <div className="form-check">
//                         <input
//                             type="radio"
//                             id="online"
//                             name="paymentMethod"
//                             value="online"
//                             checked={paymentMethod === "online"}
//                             onChange={(e) =>
//                                 setPaymentMethod(e.target.value)
//                             }
//                         />

//                         <label
//                             htmlFor="online"
//                             className="ms-2"
//                         >
//                             Online Payment
//                         </label>
//                     </div>

//                 </div>

//                 {/* COD Button Only */}
//                 {paymentMethod === "cod" && (
//                     <LoadingButton
//                         type="submit"
//                         isLoading={isLoading}
//                         className="form_btn w-100"
//                     >
//                         Place Order
//                     </LoadingButton>
//                 )}
//             </form>

//             {/* PayPal Show Only When Online Selected */}
//             {paymentMethod === "online" && (

//                 <div className="mt-4">

//                     <PayPalScriptProvider
//                         options={{
//                             "client-id":
//                                 "AaYP9dDt58Hkv4iPLQPjRhPcjssC10HP53nCUbpjJqYqo--9LaueYZGH7UMzs_wsbvjjzxFSDCdWkcNj"
//                         }}
//                     >

//                         <PayPalButtons
//                             style={{
//                                 layout: "vertical"
//                             }}

//                             createOrder={(data, actions) => {

//                                 if (!validation()) {
//                                     return Promise.reject();
//                                 }

//                                 return actions.order.create({
//                                     purchase_units: [
//                                         {
//                                             amount: {
//                                                 value: "100.00"
//                                             }
//                                         }
//                                     ]
//                                 });
//                             }}

//                             onApprove={async (data, actions) => {

//                                 try {

//                                     const order =
//                                         await actions.order.capture();

//                                     console.log(
//                                         "Payment Success",
//                                         order
//                                     );

//                                     await placeOrder();

//                                     toast.success(
//                                         "Payment successful"
//                                     );

//                                 } catch (error) {

//                                     console.log(error);
//                                     toast.error(
//                                         "Payment succeeded but order failed"
//                                     );
//                                 }
//                             }}

//                             onError={(err) => {

//                                 console.log(err);
//                                 toast.error(
//                                     "Payment Failed"
//                                 );
//                             }}
//                         />

//                     </PayPalScriptProvider>

//                 </div>
//             )}

//         </div>
//     );
// };
import React, { useState } from 'react';
import UserAPIService from '../../../../../../services/user_service';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';
import { LoadingButton } from '../../../../../../shared/helpers/helper';
import {
    PayPalButtons,
    PayPalScriptProvider
} from "@paypal/react-paypal-js";

export const Step1 = ({
    productId,
    qty,
    amount
}) => {
    

    const [formData, setFormData] = useState({
        email: "",
        mobileno: "",
        address: ""
    });
    
    const [paymentMethod, setPaymentMethod] =
        useState("cod");

    const [isLoading, setIsLoading] =
        useState(false);

    const userId =
        localStorage.getItem("userId");

    const navigate =
        useNavigate();

    const handleChange = (e) => {

        const { name, value } =
            e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const validation = () => {

        if (
            !formData.email ||
            !formData.mobileno ||
            !formData.address
        ) {
            toast.error("Fill all fields");
            return false;
        }

        return true;
    };

    const placeOrder = async () => {

        const {
            mobileno,
            address
        } = formData;

        if (productId) {

            await UserAPIService.buyNow({
                productId,
                address,
                mobileno,
                userId,
                qty,
                amount
            });

        } else {

            await UserAPIService.placeCartOrder({
                address,
                mobileno,
                userId,
                qty,
                amount
            });
        }

        toast.success(
            "Order placed successfully"
        );

        navigate("/");
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!validation()) return;

        try {

            setIsLoading(true);

            await placeOrder();

        } catch (err) {

            console.log(err);

            toast.error(
                "Order Failed"
            );

        } finally {

            setIsLoading(false);
        }
    };

    return (

        <div>

            <h4>Personal Information</h4>

            <form onSubmit={handleSubmit}>

                <input
                    type="email"
                    name="email"
                    placeholder='Email'
                    className='form-control mb-3'
                    value={formData.email}
                    onChange={handleChange}
                />

                <input
                    type="tel"
                    name="mobileno"
                    placeholder='Mobile'
                    className='form-control mb-3'
                    value={formData.mobileno}
                    onChange={handleChange}
                />

                <textarea
                    name="address"
                    placeholder='Address'
                    className='form-control mb-3'
                    value={formData.address}
                    onChange={handleChange}
                />

                {/* Payment */}

                <h5>Payment Method</h5>

                <div className='mb-3'>

                    <input
                        type="radio"
                        value="cod"
                        checked={paymentMethod === "cod"}
                        onChange={(e) =>
                            setPaymentMethod(
                                e.target.value
                            )
                        }
                    />
                    COD

                    <input
                        type="radio"
                        className='ms-4'
                        value="online"
                        checked={paymentMethod === "online"}
                        onChange={(e) =>
                            setPaymentMethod(
                                e.target.value
                            )
                        }
                    />
                    Online Payment

                </div>

                {/* COD */}

                {paymentMethod === "cod" && (

                    <LoadingButton
                        type="submit"
                        isLoading={isLoading}
                        className="form_btn w-100"
                    >
                        Place Order
                    </LoadingButton>
                )}

            </form>

            {/* PayPal */}

            {paymentMethod === "online" && (

                <PayPalScriptProvider
                    options={{
                        "client-id": "AaYP9dDt58Hkv4iPLQPjRhPcjssC10HP53nCUbpjJqYqo--9LaueYZGH7UMzs_wsbvjjzxFSDCdWkcNj"
                    }}
                >

                    <PayPalButtons

                        createOrder={(data, actions) => {

                            if (!validation()) {
                                return Promise.reject();
                            }

                            return actions.order.create({
                                purchase_units: [
                                    {
                                        amount: {
                                            value:
                                                amount.toString()
                                        }
                                    }
                                ]
                            });
                        }}

                        onApprove={async (
                            data,
                            actions
                        ) => {

                            const order =
                                await actions.order.capture();

                            console.log(order);

                            await placeOrder();

                            toast.success(
                                "Payment Success"
                            );
                        }}

                        onError={(err) => {

                            console.log(err);

                            toast.error(
                                "Payment Failed"
                            );
                        }}
                    />

                </PayPalScriptProvider>
            )}

        </div>
    );
};