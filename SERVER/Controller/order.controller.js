const OrderSchema = require("../Model/order.model");

const nodemailer = require("nodemailer");


// configure transporter
const transporter = nodemailer.createTransport({
  service: "gmail", // you can also use: smtp.ethereal.email, outlook, yahoo, etc.
  auth: {
    user: "sakthee031@gmail.com",     // replace with your email
    pass: "tkca okdl maee axiz",       // use an App Password (not your main gmail password!)
  },
});


module.exports = {

  PostOrder: async function (req, res) {
    try {
      let { name, email, number, address, product } = req.body;

      // Save order in DB
      let data = await OrderSchema.create({
        name,
        email,
        number,
        address,
        product,
      });

      res.json({
        msg: "Order successfully placed. Confirmation email sent!",
        status: true,
      });




      // Prepare email content
      const mailOptions = {
        from: '"MyShop" sakthee031@gmail.com', // sender
        to: email, // send confirmation to customer
        subject: "Order Confirmation - MyShop",
        html: `
          <h2>Thank you for your order, ${name}!</h2>
          <p>We have received your order and will process it soon.</p>
          <p><strong>Order Details:</strong></p>
          <ul>
            ${product.map((p) => `<li>${p.name} - ₹${p.price}</li>`).join("")}
          </ul>
          <p><strong>Delivery Address:</strong> ${address}</p>
          <p>Contact Number: ${number}</p>
          <hr/>
          <p>We’ll notify you when your order ships.</p>
        `,
      };

      // Send confirmation email
      await transporter.sendMail(mailOptions);

      
    } catch (error) {
      console.error("Order error:", error);
      res.json({
        status: false,
        msg: "Error in order",
        error,
      });
    }
  }
 
};
