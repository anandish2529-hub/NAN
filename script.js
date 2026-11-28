function addItem() {

    let cname = document.getElementById("cname").value;
    let cid = document.getElementById("cid").value;
    let pname = document.getElementById("pname").value;
    let pid = document.getElementById("pid").value;
    let qty = Number(document.getElementById("qty").value);
    let price = Number(document.getElementById("price").value);

    if(cname === "" || cid === "" || pname === "" || pid === "" || qty <= 0 || price <= 0) {
        alert("Please fill all details");
        return;
    }

    let total = qty * price;

    let table = document.getElementById("billTable");

    let row = table.insertRow();

    row.insertCell(0).innerHTML = cname;
    row.insertCell(1).innerHTML = cid;
    row.insertCell(2).innerHTML = pname;
    row.insertCell(3).innerHTML = pid;
    row.insertCell(4).innerHTML = qty;
    row.insertCell(5).innerHTML = price;
    row.insertCell(6).innerHTML = total;

    document.getElementById("pname").value = "";
    document.getElementById("pid").value = "";
    document.getElementById("qty").value = "";
    document.getElementById("price").value = "";
    document.getElementById("total").value = "";

    let sum = 0;

    for (let i = 1; i < table.rows.length; i++) {

        sum = sum + Number(table.rows[i].cells[6].innerHTML);

    }

    document.getElementById("grandTotal").innerHTML =
        "Grand Total: ₹" + sum;
}