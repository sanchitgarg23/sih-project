import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { 
  Popover, 
  PopoverContent, 
  PopoverTrigger 
} from "@/components/ui/popover";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { 
  Search, 
  Filter, 
  X, 
  SortAsc, 
  SortDesc,
  Calendar,
  MapPin,
  Users,
  Clock
} from "lucide-react";

interface FilterOption {
  id: string;
  label: string;
  value: string;
  count?: number;
}

interface SearchAndFilterProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  filters: {
    status?: FilterOption[];
    routes?: FilterOption[];
    occupancy?: FilterOption[];
    timeRange?: FilterOption[];
  };
  activeFilters: Record<string, string[]>;
  onFilterChange: (category: string, values: string[]) => void;
  sortBy: string;
  sortOrder: "asc" | "desc";
  onSortChange: (sortBy: string, order: "asc" | "desc") => void;
  placeholder?: string;
  showAdvancedFilters?: boolean;
}

const SearchAndFilter = ({
  searchQuery,
  onSearchChange,
  filters,
  activeFilters,
  onFilterChange,
  sortBy,
  sortOrder,
  onSortChange,
  placeholder = "Search...",
  showAdvancedFilters = true,
}: SearchAndFilterProps) => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  
  const getActiveFilterCount = () => {
    return Object.values(activeFilters).reduce((count, values) => count + values.length, 0);
  };

  const clearAllFilters = () => {
    Object.keys(activeFilters).forEach(category => {
      onFilterChange(category, []);
    });
  };

  const removeFilter = (category: string, value: string) => {
    const currentValues = activeFilters[category] || [];
    onFilterChange(category, currentValues.filter(v => v !== value));
  };

  const handleFilterToggle = (category: string, value: string, checked: boolean) => {
    const currentValues = activeFilters[category] || [];
    if (checked) {
      onFilterChange(category, [...currentValues, value]);
    } else {
      onFilterChange(category, currentValues.filter(v => v !== value));
    }
  };

  const sortOptions = [
    { value: "name", label: "Name" },
    { value: "time", label: "Time" },
    { value: "occupancy", label: "Occupancy" },
    { value: "status", label: "Status" },
    { value: "route", label: "Route" },
  ];

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder={placeholder}
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10"
          />
        </div>
        
        {showAdvancedFilters && (
          <Popover open={isFilterOpen} onOpenChange={setIsFilterOpen}>
            <PopoverTrigger asChild>
              <Button variant="outline" className="relative">
                <Filter className="h-4 w-4 mr-2" />
                Filters
                {getActiveFilterCount() > 0 && (
                  <Badge variant="secondary" className="ml-2 h-5 w-5 p-0 flex items-center justify-center">
                    {getActiveFilterCount()}
                  </Badge>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80" align="end">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium">Filters</h4>
                  {getActiveFilterCount() > 0 && (
                    <Button variant="ghost" size="sm" onClick={clearAllFilters}>
                      Clear all
                    </Button>
                  )}
                </div>

                {/* Status Filter */}
                {filters.status && (
                  <div className="space-y-2">
                    <Label className="text-sm font-medium">Status</Label>
                    <div className="space-y-2">
                      {filters.status.map((option) => (
                        <div key={option.id} className="flex items-center space-x-2">
                          <Checkbox
                            id={`status-${option.id}`}
                            checked={(activeFilters.status || []).includes(option.value)}
                            onCheckedChange={(checked) => 
                              handleFilterToggle("status", option.value, checked as boolean)
                            }
                          />
                          <Label htmlFor={`status-${option.id}`} className="text-sm flex-1">
                            {option.label}
                            {option.count && (
                              <span className="text-muted-foreground ml-1">({option.count})</span>
                            )}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {filters.status && filters.routes && <Separator />}

                {/* Routes Filter */}
                {filters.routes && (
                  <div className="space-y-2">
                    <Label className="text-sm font-medium">Routes</Label>
                    <div className="space-y-2">
                      {filters.routes.map((option) => (
                        <div key={option.id} className="flex items-center space-x-2">
                          <Checkbox
                            id={`route-${option.id}`}
                            checked={(activeFilters.routes || []).includes(option.value)}
                            onCheckedChange={(checked) => 
                              handleFilterToggle("routes", option.value, checked as boolean)
                            }
                          />
                          <Label htmlFor={`route-${option.id}`} className="text-sm flex-1">
                            {option.label}
                            {option.count && (
                              <span className="text-muted-foreground ml-1">({option.count})</span>
                            )}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {filters.routes && filters.occupancy && <Separator />}

                {/* Occupancy Filter */}
                {filters.occupancy && (
                  <div className="space-y-2">
                    <Label className="text-sm font-medium">Occupancy Level</Label>
                    <div className="space-y-2">
                      {filters.occupancy.map((option) => (
                        <div key={option.id} className="flex items-center space-x-2">
                          <Checkbox
                            id={`occupancy-${option.id}`}
                            checked={(activeFilters.occupancy || []).includes(option.value)}
                            onCheckedChange={(checked) => 
                              handleFilterToggle("occupancy", option.value, checked as boolean)
                            }
                          />
                          <Label htmlFor={`occupancy-${option.id}`} className="text-sm flex-1">
                            {option.label}
                            {option.count && (
                              <span className="text-muted-foreground ml-1">({option.count})</span>
                            )}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </PopoverContent>
          </Popover>
        )}

        {/* Sort Options */}
        <Select value={sortBy} onValueChange={(value) => onSortChange(value, sortOrder)}>
          <SelectTrigger className="w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {sortOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Button
          variant="outline"
          size="icon"
          onClick={() => onSortChange(sortBy, sortOrder === "asc" ? "desc" : "asc")}
        >
          {sortOrder === "asc" ? <SortAsc className="h-4 w-4" /> : <SortDesc className="h-4 w-4" />}
        </Button>
      </div>

      {/* Active Filters */}
      {getActiveFilterCount() > 0 && (
        <div className="flex flex-wrap gap-2">
          {Object.entries(activeFilters).map(([category, values]) =>
            values.map((value) => {
              const filterGroup = filters[category as keyof typeof filters];
              const option = filterGroup?.find(opt => opt.value === value);
              return (
                <Badge key={`${category}-${value}`} variant="secondary" className="gap-1">
                  {option?.label || value}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-auto p-0 hover:bg-transparent"
                    onClick={() => removeFilter(category, value)}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </Badge>
              );
            })
          )}
        </div>
      )}
    </div>
  );
};

export default SearchAndFilter;
