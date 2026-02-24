import { useFilter } from "../contexts/FilterContext";

export const FilterButtons = () => {
    const {filter, setFilter} = useFilter();

    return (
        <div>
            <button>All</button>
            <button></button>
        </div>
    )
}