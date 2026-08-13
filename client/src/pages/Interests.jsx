import {
    useEffect,
    useState
} from "react";

import API from "../services/api";

import MainLayout from "../components/MainLayout";

import {
    FiPlus,
    FiTrash2,
    FiStar
} from "react-icons/fi";

function Interests() {

    const [topic, setTopic] =
        useState("");

    const [interests, setInterests] =
        useState([]);

    const user =
        JSON.parse(localStorage.getItem("user"));

    // TOPICS

    const suggestedTopics = [

        "AI",
        "Technology",
        "Cricket",
        "IPL",
        "Football",
        "Bitcoin",
        "Startups",
        "Tesla",
        "SpaceX",
        "Health",
        "Movies",
        "OpenAI",
        "Business",
        "Gaming",
        "Science"

    ];

    // FETCH INTERESTS

    const fetchInterests = async () => {

        try {

            const response =
                await API.get(
                    `/watchlist/${user.id}`
                );

            setInterests(
                response.data || []
            );

        } catch (error) {

            console.log(
                "Interest Error:",
                error.response?.data ||
                error.message
            );

        }

    };

    // ADD TOPIC

    const addTopic = async () => {

        // EMPTY CHECK

        if (topic.trim() === "")
            return;

        // DUPLICATE CHECK

        const alreadyExists =
            interests.some(

                (item) =>

                    item.topic
                        .toLowerCase()
                        .trim()

                    ===

                    topic
                        .toLowerCase()
                        .trim()

            );

        if (alreadyExists) {

            setTopic("");

            return;

        }

        try {

            await API.post(

                "/watchlist/add",

                {
                    user_id: user.id,
                    topic
                }

            );

            setTopic("");

            fetchInterests();

        } catch (error) {

            console.log(
                "Add Topic Error:",
                error.response?.data ||
                error.message
            );

        }

    };

    // DELETE

    const deleteTopic = async (id) => {

        try {

            await API.delete(
                `/watchlist/delete/${id}`
            );

            fetchInterests();

        } catch (error) {

            console.log(
                "Delete Topic Error:",
                error.response?.data ||
                error.message
            );

        }

    };

    // CLEAR

    const clearInterests = async () => {

        try {

            await API.delete(
                `/watchlist/clear/${user.id}`
            );

            fetchInterests();

        } catch (error) {

            console.log(
                "Clear Error:",
                error.response?.data ||
                error.message
            );

        }

    };

    // LOAD

    useEffect(() => {

        if (user) {

            fetchInterests();

        }

    }, []);

    // NOT LOGGED IN

    if (!user) {

        return (

            <MainLayout>

                <div className="empty-state">

                    <h2>
                        Please Login First
                    </h2>

                </div>

            </MainLayout>

        );

    }

    return (

        <MainLayout>

            {/* HEADER */}

            <div className="interest-header">

                <div>

                    <h1 className="page-title">

                        My Interests

                    </h1>

                    <p className="page-subtitle">

                        Personalize your news feed
                        with topics you care about.

                    </p>

                </div>

                {
                    interests.length > 0 && (

                        <button
                            className="
                                btn
                                btn-danger
                            "
                            onClick={clearInterests}
                        >

                            <FiTrash2 />

                            Clear All

                        </button>

                    )
                }

            </div>

            {/* TOPIC PANEL */}

            <div className="modern-panel">

                <div className="panel-header">

                    <div>

                        <h3>

                            Discover Topics

                        </h3>

                        <p>

                            Select or add your
                            favorite interests.

                        </p>

                    </div>

                </div>

                {/* SUGGESTIONS */}

                <div className="topic-grid">

                    {
                        suggestedTopics.map(
                            (
                                item,
                                index
                            ) => {

                                const exists =
                                    interests.some(

                                        (interest) =>

                                            interest.topic
                                                .toLowerCase()

                                            ===

                                            item.toLowerCase()

                                    );

                                return (

                                    <button
                                        key={index}
                                        className={
                                            exists

                                                ? "category-chip active"

                                                : "category-chip"
                                        }
                                        onClick={() =>
                                            setTopic(item)
                                        }
                                    >

                                        {item}

                                    </button>

                                );

                            }
                        )
                    }

                </div>

                {/* INPUT */}

                <div className="interest-input-wrapper">

                    <input
                        type="text"
                        className="
                            modern-input
                        "
                        placeholder="
                            Add custom topic...
                        "
                        value={topic}
                        onChange={(e) =>
                            setTopic(
                                e.target.value
                            )
                        }
                    />

                    <button
                        className="
                            btn
                            btn-primary
                        "
                        onClick={addTopic}
                    >

                        <FiPlus />

                        Add Topic

                    </button>

                </div>

            </div>

            {/* INTERESTS */}

            <div className="section-header mt-5">

                <h2>

                    Your Topics

                </h2>

            </div>

            {
                interests.length === 0 ? (

                    <div className="empty-state">

                        <h3>
                            No Interests Added
                        </h3>

                        <p>
                            Start adding topics to
                            personalize your feed.
                        </p>

                    </div>

                ) : (

                    <div className="interest-grid">

                        {
                            interests.map(
                                (item) => (

                                    <div
                                        className="
                                            interest-card
                                        "
                                        key={item.id}
                                    >

                                        <div
                                            className="
                                                interest-left
                                            "
                                        >

                                            <div
                                                className="
                                                    interest-icon
                                                "
                                            >

                                                <FiStar />

                                            </div>

                                            <div>

                                                <h5>

                                                    {item.topic}

                                                </h5>

                                                <p>

                                                    Personalized
                                                    news topic

                                                </p>

                                            </div>

                                        </div>

                                        <button
                                            className="
                                                btn
                                                btn-danger
                                            "
                                            onClick={() =>
                                                deleteTopic(
                                                    item.id
                                                )
                                            }
                                        >

                                            <FiTrash2 />

                                        </button>

                                    </div>

                                )
                            )
                        }

                    </div>

                )
            }

        </MainLayout>

    );

}

export default Interests;