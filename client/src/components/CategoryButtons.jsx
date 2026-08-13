function CategoryButtons({ onCategorySelect }) {

    const categories = [
        "business",
        "entertainment",
        "general",
        "health",
        "science",
        "sports",
        "technology"
    ];

    return (

        <div className="d-flex flex-wrap gap-2 mb-4">

            {
                categories.map((category, index) => (

                    <button
                        key={index}
                        className="btn btn-dark text-capitalize"
                        onClick={() => onCategorySelect(category)}
                    >
                        {category}
                    </button>

                ))
            }

        </div>

    );

}

export default CategoryButtons;