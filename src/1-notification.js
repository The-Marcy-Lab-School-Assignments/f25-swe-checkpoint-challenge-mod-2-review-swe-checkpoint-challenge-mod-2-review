// Problem 1: Inheritance and Polymorphism - Notification System
// Implement your Notification, EmailNotification, and PushNotification classes below

class Notification {
    constructor(recipient, message, timestamp) {
        this.recipient = recipient
        this.message = message
        this.timestamp = new Date()
    }

    send() {
        return `Sending notification to ${this.recipient}: ${this.message}`
    }

    getFormattedTimestamp() {
        let year = this.timestamp.getFullYear()
        let month = this.timestamp.getMonth() + 1
        let day = this.timestamp.getDate() + 1

        month = month < 10 ? `0${month}` : month
        day = day < 10 ? `0${day}` : day

        return `${month}/${day}/${year}`
    }
}

class EmailNotification extends Notification{
    constructor(recipient, message, subject) {
        super(recipient, message)
        this.subject = subject
    }

    send() {
        return `Sending email to ${this.recipient} with subject '${this.subject}': ${this.message}`
    }
}

class PushNotification extends Notification{
    constructor(recipient, message, appName, badge) {
        super(recipient, message)
        this.appName = appName
        this.badge = badge
    }

    send() {
        return `Sending push from ${this.appName} to ${this.recipient}: ${this.message} (Badge: ${this.badge})`
    }
}


const test = () => {

}

module.exports = { Notification, EmailNotification, PushNotification };
