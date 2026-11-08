const SkipLink = () => {
  const handleClick = (event) => {
    event.preventDefault();
    document.getElementById("main")?.focus();
  };

  return (
    <a href="#main" className="skip" onClick={handleClick}>
      Skip to content
    </a>
  );
};

export { SkipLink };
