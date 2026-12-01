import "./CollectionCard.css";
import { NavLink } from "react-router-dom";

const CollectionCard = (props) => {
    const { images, name, brand, pricing, id: jewel_ID } = props;
    return (
        <article className="collection-card">
            <NavLink to={`/jewel/${jewel_ID}`}>
                <img src={images[0]} alt={name} />
            </NavLink>
            <h3>{name}</h3>
            <p>{brand}</p>
            <h3>${pricing.price}</h3>
        </article>
    );
};

export default CollectionCard;
