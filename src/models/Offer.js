class Offer {

    constructor(driverId, price) {

        this.driverId = driverId;

        this.price = Number(price);

        this.status = "Pending";

        this.createdAt = Date.now();

    }

}

export default Offer;