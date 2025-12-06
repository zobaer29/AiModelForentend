import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const AllModel = () => {
  const [models, setModels] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [frameworkFilter, setFrameworkFilter] = useState("");
  const [useCaseFilter, setUseCaseFilter] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ total: 0, filtered: 0 });

  useEffect(() => {
    setLoading(true);
    fetch("https://backend-sigma-lac-4ewhy61yle.vercel.app/model")
      .then((res) => res.json())
      .then((data) => {
        setModels(data);
        setStats({ total: data.length, filtered: data.length });
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  const frameworks = [...new Set(models.map((m) => m.framework))];
  const useCases = [...new Set(models.map((m) => m.useCase))];

  const filteredModels = React.useMemo(() => {
    let filtered = models.filter((model) => {
      const matchesSearch =
        model.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        model.description?.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFramework =
        !frameworkFilter || model.framework === frameworkFilter;
      const matchesUseCase = !useCaseFilter || model.useCase === useCaseFilter;

      return matchesSearch && matchesFramework && matchesUseCase;
    });

    filtered.sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
        case "oldest":
          return new Date(a.createdAt || 0) - new Date(b.createdAt || 0);
        case "name":
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });

    return filtered;
  }, [models, searchTerm, frameworkFilter, useCaseFilter, sortBy]);

  useEffect(() => {
    setStats((prev) => ({ ...prev, filtered: filteredModels.length }));
  }, [filteredModels.length]);

  const clearFilters = () => {
    setSearchTerm("");
    setFrameworkFilter("");
    setUseCaseFilter("");
    setSortBy("newest");
  };

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">AI Model Hub</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Discover, explore, and implement cutting-edge AI models
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="card shadow-lg hover:shadow-xl transition-shadow">
            <div className="card-body">
              <p className="text-sm font-medium">Total Models</p>
              <p className="text-4xl font-bold">{stats.total}</p>
              <p className="text-xs mt-1">Available for exploration</p>
            </div>
          </div>

          <div className="card shadow-lg hover:shadow-xl transition-shadow">
            <div className="card-body">
              <p className="text-sm font-medium">Showing</p>
              <p className="text-4xl font-bold">{stats.filtered}</p>
              <p className="text-xs mt-1">Matching your criteria</p>
            </div>
          </div>

          <div className="card shadow-lg hover:shadow-xl transition-shadow">
            <div className="card-body">
              <p className="text-sm font-medium">Frameworks</p>
              <p className="text-4xl font-bold">{frameworks.length}</p>
              <p className="text-xs mt-1">Different technologies</p>
            </div>
          </div>
        </div>

        {/* Filter Card */}
        <div className="card shadow-lg mb-8">
          <div className="card-body">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-4">
              <input
                type="text"
                placeholder="Search models..."
                className="input input-bordered w-full"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />

              <select
                className="select select-bordered w-full"
                value={frameworkFilter}
                onChange={(e) => setFrameworkFilter(e.target.value)}
              >
                <option value="">All Frameworks</option>
                {frameworks.map((fw) => (
                  <option key={fw} value={fw}>
                    {fw}
                  </option>
                ))}
              </select>

              <select
                className="select select-bordered w-full"
                value={useCaseFilter}
                onChange={(e) => setUseCaseFilter(e.target.value)}
              >
                <option value="">All Use Cases</option>
                {useCases.map((uc) => (
                  <option key={uc} value={uc}>
                    {uc}
                  </option>
                ))}
              </select>

              <select
                className="select select-bordered w-full"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="name">Name A-Z</option>
              </select>
            </div>

            {(frameworkFilter || useCaseFilter || searchTerm) && (
              <button onClick={clearFilters} className="btn">
                Clear all filters
              </button>
            )}
          </div>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="text-center py-20">
            <span className="loading loading-spinner loading-lg mb-4"></span>
            <p className="text-lg font-medium mb-2">Loading AI Models</p>
          </div>
        ) : (
          <>
            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredModels.map((model) => (
                <div
                  key={model._id}
                  className="card shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  <figure className="relative h-48 overflow-hidden">
                    <img
                      src={model.image}
                      alt={model.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform"
                    />
                  </figure>

                  <div className="card-body p-5">
                    <h3 className="card-title text-lg truncate">
                      {model.name}
                    </h3>

                    {model.description && (
                      <p className="text-sm mb-4 line-clamp-2">
                        {model.description}
                      </p>
                    )}

                    <div className="card-actions justify-end pt-4 border-t">
                      <Link
                        to={`/viewmore/${model._id}`}
                        className="btn btn-sm"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default AllModel;
