import ReactPaginate, { type ReactPaginateProps } from "react-paginate";
import css from "./Pagination.module.css";

interface PaginationProps {
  pageCount: number;
  onPageChange: (selectedPage: number) => void;
}

export default function Pagination({
  pageCount,
  onPageChange,
}: PaginationProps) {
  const handlePageChange: ReactPaginateProps["onPageChange"] = (event) => {
    onPageChange(event.selected + 1);
  };

  return (
    <ReactPaginate
      className={css.pagination}
      pageClassName={css.page}
      activeClassName={css.active}
      previousClassName={css.prev}
      nextClassName={css.next}
      breakClassName={css.break}
      pageCount={pageCount}
      onPageChange={handlePageChange}
    />
  );
}
