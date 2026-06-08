const country = document.getElementById("country");
const province = document.getElementById("province");
const district = document.getElementById("district");

// Nepal data
const data = {
    Koshi: ["Bhojpur","Dhankuta","Ilam","Jhapa","Morang","Sunsari","Taplejung"],
    Madhesh: ["Saptari","Siraha","Dhanusha","Mahottari","Bara","Parsa"],
    Bagmati: ["Kathmandu","Lalitpur","Bhaktapur","Chitwan","Makwanpur"],
    Gandaki: ["Kaski","Lamjung","Tanahun","Gorkha","Parbat"],
    Lumbini: ["Rupandehi","Kapilvastu","Dang","Banke","Palpa"],
    Karnali: ["Surkhet","Jumla","Dolpa","Humla","Mugu"],
    Sudurpashchim: ["Kailali","Kanchanpur","Doti","Baitadi","Dadeldhura"]
};

// Country change
country.addEventListener("change", function () {

    let selectedCountry = this.value;

    province.innerHTML = '<option value="">-- Select Province --</option>';
    district.innerHTML = '<option value="">-- Select District --</option>';

    if (selectedCountry === "Nepal") {

        province.disabled = false;
        district.disabled = true;

        Object.keys(data).forEach(p => {
            province.innerHTML += `<option value="${p}">${p}</option>`;
        });

    } else {

        // Other countries → disable both
        province.disabled = true;
        district.disabled = true;

        province.innerHTML = '<option value="">N/A</option>';
        district.innerHTML = '<option value="">N/A</option>';
    }
});

// Province change
province.addEventListener("change", function () {

    let selectedProvince = this.value;

    district.innerHTML = '<option value="">-- Select District --</option>';

    if (data[selectedProvince]) {

        district.disabled = false;

        data[selectedProvince].forEach(d => {
            district.innerHTML += `<option value="${d}">${d}</option>`;
        });

    } else {
        district.disabled = true;
    }
});