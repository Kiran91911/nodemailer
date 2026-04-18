import nodeMailer from 'nodemailer';


const transporter=nodeMailer.createTransport({
    service:'gmail',
    host:'smtp.gmail.com',
    port:587,
    auth:{
        user:process.env.EMAIL,
        pass:process.env.PASSWORD      
    }
})

class Mail{
    constructor(){ 
        this.mailOptions = {
            from: {
                address: process.env.EMAIL,
                name: 'KiranKumar'
            }
        };
    }

    /**
     * @param {string} name
     */
    setCompanyName(name) {
        this.mailOptions.from.name = name;
    }

    /**
     * 
     * @param {string} email 
     */ 

    setSenderEmail(email) {
        this.mailOptions.from.address = email;
    }

    /**
     * @param {string} receiver
     */
    setTo(receiver) {
        this.mailOptions.to = receiver;
    }

    /**
     * @param {string} subject
     */
    setSubject(subject) {
        this.mailOptions.subject = subject;
    }

    /**
     * @param {string} text
     */
    setText(text) {
        /**
         * @type {string}
         */
        this.mailOptions.text = text;
    }

    /**
     * @param {string} html
     */
    setHtml(html) {
        /**
         * @type {string}
         */
        this.mailOptions.html = html;
    }
    /**
     * @return {void}
     */

    send(){
        transporter.sendMail(this.mailOptions, (error, info) => {
            if (error) {
              console.log('Error sending email:', error);
            } else {
                  console.log('Email sent:', info.response);
            }
            });

    }
     


}

export default Mail;
