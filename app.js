(function(){

    const container = document.getElementById("datatable");
 
    const columns = [
        { key: 'id', label: 'Id' },
        { key: 'name', label: 'Product Name' },
        { key: 'category', label: 'Category' },
        { key: 'price', label: 'Price' },
        { key: 'stock', label: 'Stock' },
        { key: 'status', label: 'Status' },
    ];


    function formatPrice (value) { 
        return `$${value.toFixed(2)}`;
    }
    
    function formatStatus (status) {
        const statusMap = {
            in_stock: {
                label: "In Stock",
                class: "success"
            },
            low_stock: { 
                label: "Low Stock",
                class: "warning"},
            out_of_stock: { 
                label: "Out Of Stock",
                class: "danger"
            }
        }

        const info  = statusMap[status] || {label: status, class: ""};
        return `<span class="dt-badge ${info.class}">${info.label}</span>`
    }

    function createHeader(){
        const thead = document.createElement("thead");
        const tr = document.createElement("tr");

        columns.forEach((col) => {
            const th = document.createElement("th");
            th.textContent = col.label;
            tr.appendChild(th);
        });

        thead.appendChild(tr);

        return thead;
    }


    function createBody(data){
        const tbody = document.createElement("tbody");

        data.forEach((row)=>{
            const tr = document.createElement("tr");

            columns.forEach((col) => {
                const td = document.createElement("td");
                const value = row[col.key];

                if(col.key === 'price'){
                    td.textContent = formatPrice(value);
                }
                else if (col.key === 'status'){
                    td.innerHTML = formatStatus(value);
                }else{
                    td.textContent = value;
                } 

                tr.appendChild(td);
            });
            tbody.appendChild(tr);
        });
        return tbody;
    }

    function renderTable(data){
        const wrapper = document.createElement("div");
        wrapper.className = "dt-wrapper";

        const tableContainer = document.createElement("div");
        tableContainer.className = "dt-table-container";

        const table = document.createElement("table");
        table.className =  "dt-table";

        table.appendChild(createHeader());

        table.appendChild(createBody(data));

        tableContainer.appendChild(table);
        wrapper.appendChild(tableContainer);

        container.innerText = "";
        container.appendChild(wrapper);
    }

    renderTable(DEMO_DATA);
})()