"use client";

import { useState } from "react";
import { Input } from "~/app/components/form";
import styles from "./codex.module.css";
import hidden from "~/app/styles/visually-hidden.module.css";

export function SearchFilter({
  placeholder,
  onSearch,
}: {
  placeholder: string;
  onSearch: (term: string) => void;
}) {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className={styles.search}>
      <label htmlFor="search" className={hidden.visuallyHidden}>
        Search
      </label>
      <Input
        type="text"
        className={styles.searchInput}
        placeholder={placeholder}
        onChange={(e) => {
          const newSearchTerm = e.target.value;
          setSearchTerm(newSearchTerm);
          onSearch(newSearchTerm); // Directly call onSearch
        }}
        value={searchTerm}
      />
    </div>
  );
}
