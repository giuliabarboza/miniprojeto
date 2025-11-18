const { useState } = React;

function CartaoPerfil({ nome, preco, imagem, descricao }) {

    const [isExpanded, setVerDescricao] = useState(false);

    function verDescricao() {
        setVerDescricao(!isExpanded); 
    }

    return (

        <div 
            className="card-produto"
            onClick={verDescricao} 
        >
            <img src={imagem} alt={nome} className="produto-imagem" />
            <div className="produto-info">
                <h2 className="produto-nome">{nome}</h2>
                <p className="produto-preco">{preco}</p>
                
                {}
                {isExpanded && (
                    <p className="produto-descricao">{descricao}</p>
                )}
            </div>
        </div>
    );
}

function App() {

    const produtos = [
        {
            nome: "Fone de ouvido JBL",
            preco: "R$ 270,00",
            imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYRMe4DEuMFM2EDlDcQG57-JjhXdOvw_k4yw&s", 
            descricao: "Fone de Ouvido JBL, cor preto"
        },
        {
            nome: "Caixa de Som JBL",
            preco: "R$ 1000,00",
            imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTp-Qnbyh1nxZOzDtMlbQTSIJMaooPLAcpDpA&s", 
            descricao: "Caixa de Som JBL, grande."
        },
        {
            nome: "Smartwatch",
            preco: "R$ 2000,00",
            imagem: "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/MXM83ref_FV99_VW_34FR+watch-case-46-aluminum-rosegold-nc-s11_VW_34FR+watch-face-46-aluminum-rosegold-s11_VW_34FR?wid=752&hei=720&bgc=fafafa&trim=1&fmt=p-jpg&qlt=80&.v=RS9tdlNZM2NaZ0FSNHV6djJaNGYzVW5TeWJ6QW43NUFnQ2V4cmRFc1VnWWYyNHkrWFJNZ1BodmdwcWlUcmtNMkwxR1VjczBRUndzT2Q0Nmd3VU9YVHRGNnlaeXQ4NGFKQTAzc0NGeHR2aWJiLzMwazFsQmpWNUowMkIwc3EzL0xwd25NdUhvSHVkVURMQTRhaGx2TnhQeDMxaWg4TFhITTVrUW41Z084dENpYmZuSTdFUnErS0g3SWYxazQrNDdyRzE3K0tORmZaUy9vOVdqTEp2dmJNejYzeU9tazM3Y3R2NEpTSDNrQk5IUE1DZkp0M2IrYkljREFOY3cybExOWg", 
            descricao: "Smartwatch Apple"
        }
    ];

    return (
        <div className="container">
            {produtos.map((item, index) => (
                <CartaoPerfil
                    key={index}
                    nome={item.nome}
                    preco={item.preco}
                    imagem={item.imagem}
                    descricao={item.descricao} 
                />
            ))}
        </div>
    );
}

ReactDOM.render(<App />, document.getElementById("root"));