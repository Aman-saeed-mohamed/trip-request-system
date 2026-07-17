class Trip {

    constructor(
        riderId,
        pickup,
        destination,
        city,
        category
    ) {

        this.riderId = riderId;

        this.pickup = pickup;

        this.destination = destination;

        this.city = city;

        this.category = category;

        this.status = "Searching";

        this.acceptedDriver = null;

        this.createdAt = null;

        this.updatedAt = null;

    }

}

export default Trip;