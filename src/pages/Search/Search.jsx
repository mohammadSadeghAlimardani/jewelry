import "./Search.css";
import Navbar from "../../components/Navbar/Navbar";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { AppContext } from "../../App";
import CollectionCard from "./CollectionCard";

const jewelryProductsURL =
    "https://api.m0ckly.site/m/6a97ad5307cac036/jewelry-products?name=";

const Search = () => {
    const { searchTerm, setSearchTerm } = useContext(AppContext);
    const [collections, setCollections] = useState(null);
    const [isEnableFetch, setIsEnableFetch] = useState(false);

    const { data } = useQuery({
        queryKey: ["jewelry", searchTerm],
        queryFn: async () => {
            const response = await axios.get(
                `${jewelryProductsURL}${searchTerm}`,
            );
            return response.data;
        },
        enabled: isEnableFetch,
    });

    useEffect(() => {
        setCollections(data);
    }, [data]);

    const searchJewelry = (event) => {
        event.preventDefault();
        const formData = new FormData(event.target);
        const searchValue = formData.get("search-jewelry-input");
        setSearchTerm(searchValue);
        setIsEnableFetch(true);
    };
    return (
        <>
            <Navbar />
            <div className="search">
                <section className="section-center search-center">
                    <form onSubmit={searchJewelry}>
                        <input
                            type="search"
                            name="search-jewelry-input"
                            defaultValue={searchTerm}
                        />
                        <button className="btn btn-main">search</button>
                    </form>
                    <div className="collections col col-4">
                        {collections?.length === 0 ? (
                            <p>No Matching collections found...</p>
                        ) : (
                            collections?.map((collection) => {
                                return (
                                    <CollectionCard
                                        key={collection.id}
                                        {...collection}
                                    />
                                );
                            })
                        )}
                    </div>
                </section>
            </div>
        </>
    );
};

export default Search;
