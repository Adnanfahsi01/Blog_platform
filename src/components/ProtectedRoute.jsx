import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

function ProtectedRoute({ children, requiredRole }) {
  const { currentUser, isAuthenticated } = useSelector(state => state.auth);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && currentUser?.role !== requiredRole) {
    return (
      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-md-6">
            <div className="card border-danger">
              <div className="card-body text-center">
                <i className="bi bi-shield-exclamation display-1 text-danger"></i>
                <h3 className="card-title mt-3 text-danger">Access Denied</h3>
                <p className="card-text text-muted">
                  You don't have permission to access this page.
                  {requiredRole === 'writer' && (
                    <>
                      <br />
                      <strong>Only writers can access this feature.</strong>
                    </>
                  )}
                </p>
                <a href="/" className="btn btn-primary">
                  <i className="bi bi-house me-2"></i>
                  Go to Home
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return children;
}

export default ProtectedRoute;
